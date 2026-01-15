import { useState } from 'react';
import { adminAPI } from '../services/api';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const SalesDownloadModal = ({ isOpen, onClose }) => {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState(() => {
        const endDate = new Date();
        const startDate = new Date();
        startDate.setDate(startDate.getDate() - 30);
        return {
            startDate: startDate.toISOString().split('T')[0],
            endDate: endDate.toISOString().split('T')[0],
        };
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleGenerateReport = async (e) => {
        e.preventDefault();

        if (!formData.startDate || !formData.endDate) {
            alert('⚠️ Mohon isi tanggal mulai dan tanggal akhir');
            return;
        }

        if (new Date(formData.startDate) > new Date(formData.endDate)) {
            alert('⚠️ Tanggal mulai tidak boleh lebih besar dari tanggal akhir');
            return;
        }

        setLoading(true);

        try {
            // Fetch all orders to filter locally
            // Assumption: adminAPI.getOrders() returns all orders or we can pass an empty status to get all.
            // Based on previous analysis, adminAPI.getOrders(filter) calls /admin/orders?status=filter.
            // Passing empty string should return all orders.
            const response = await adminAPI.getOrders('');

            let allOrders = [];
            // Handle different potential response structures safely
            if (Array.isArray(response.data)) {
                allOrders = response.data;
            } else if (response.data && Array.isArray(response.data.orders)) {
                allOrders = response.data.orders;
            } else if (response.data && typeof response.data === 'object') {
                // If it's an object but not clearly having orders array, try to find an array property or default empty
                allOrders = Object.values(response.data).find(Array.isArray) || [];
            }

            // Filter by date range
            const start = new Date(formData.startDate);
            start.setHours(0, 0, 0, 0);

            const end = new Date(formData.endDate);
            end.setHours(23, 59, 59, 999);

            const filteredOrders = allOrders.filter(order => {
                const orderDate = new Date(order.createdAt);
                return orderDate >= start && orderDate <= end;
            });

            if (filteredOrders.length === 0) {
                alert('⚠️ Tidak ada data penjualan pada periode ini.');
                setLoading(false);
                return;
            }

            // Generate PDF
            const doc = new jsPDF();

            // -- Header --
            doc.setFontSize(24);
            doc.setTextColor(0, 0, 0); // Black
            doc.setFont("helvetica", "bold");
            doc.text("Strike Store", 105, 20, { align: "center" });

            doc.setFontSize(10);
            doc.setTextColor(50, 50, 50); // Dark Grey
            doc.setFont("helvetica", "normal");
            doc.text("Laporan Penjualan Resmi", 105, 27, { align: "center" });

            doc.setDrawColor(0); // Black
            doc.line(15, 35, 195, 35);

            // -- Report Info --
            doc.setFontSize(16);
            doc.setTextColor(0, 0, 0);
            doc.setFont("helvetica", "bold");
            doc.text("LAPORAN PENJUALAN", 105, 48, { align: "center" });

            doc.setFontSize(10);
            doc.setFont("helvetica", "normal");
            doc.text(`Periode: ${new Date(formData.startDate).toLocaleDateString('id-ID')} s/d ${new Date(formData.endDate).toLocaleDateString('id-ID')}`, 105, 55, { align: "center" });

            // Stats Calculation
            const totalRevenue = filteredOrders.reduce((sum, order) => sum + (Number(order.totalPrice) || 0), 0);
            const totalOrders = filteredOrders.length;
            const completedOrders = filteredOrders.filter(o => o.status === 'completed').length;

            // -- Summary Box --
            doc.setDrawColor(0);
            doc.setFillColor(250, 250, 250);
            doc.roundedRect(14, 65, 182, 25, 3, 3, 'FD'); // Fill and Draw (border)

            doc.setFontSize(10);

            doc.text("Total Pesanan:", 20, 75);
            doc.setFont("helvetica", "bold");
            doc.text(`${totalOrders} Order`, 20, 82);
            doc.setFont("helvetica", "normal");

            doc.text("Pesanan Selesai:", 80, 75);
            doc.setFont("helvetica", "bold");
            doc.text(`${completedOrders} Order`, 80, 82);
            doc.setFont("helvetica", "normal");

            doc.text("Total Pendapatan:", 140, 75);
            doc.setFont("helvetica", "bold");
            doc.setTextColor(0, 0, 0); // Black
            doc.text(`Rp ${totalRevenue.toLocaleString('id-ID')}`, 140, 82);
            doc.setTextColor(0);

            // -- Table --
            const tableColumn = ["Tanggal", "ID Order", "Pelanggan", "Status", "Total"];
            const tableRows = [];

            // Sort by date desc
            filteredOrders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

            filteredOrders.forEach(order => {
                const orderData = [
                    new Date(order.createdAt).toLocaleDateString('id-ID'),
                    `#${order.id.toString().substring(0, 8).toUpperCase()}`,
                    order.customerName || order.user?.name || 'Pelanggan',
                    order.status.toUpperCase(),
                    `Rp ${Number(order.totalPrice).toLocaleString('id-ID')}`
                ];
                tableRows.push(orderData);
            });

            autoTable(doc, {
                head: [tableColumn],
                body: tableRows,
                startY: 100,
                theme: 'plain',
                headStyles: {
                    fillColor: [240, 240, 240], // Light Grey
                    textColor: 0, // Black
                    fontStyle: 'bold',
                    lineWidth: 0.1,
                    lineColor: 0
                },
                columnStyles: {
                    0: { cellWidth: 30 },
                    1: { cellWidth: 25, fontStyle: 'bold' },
                    4: { halign: 'right', fontStyle: 'bold' }
                },
                styles: {
                    fontSize: 9,
                    cellPadding: 3,
                    textColor: 0,
                    lineColor: 0,
                    lineWidth: 0.1
                },
                alternateRowStyles: {
                    fillColor: [255, 255, 255]
                }
            });

            // -- Footer --
            const pageCount = doc.internal.getNumberOfPages();
            doc.setFontSize(8);
            doc.setTextColor(50, 50, 50);
            for (let i = 1; i <= pageCount; i++) {
                doc.setPage(i);
                doc.text(`Mancing Strike Store - Generated on ${new Date().toLocaleDateString('id-ID')}`, 14, doc.internal.pageSize.height - 10);
                doc.text(`Page ${i} of ${pageCount}`, 196, doc.internal.pageSize.height - 10, { align: 'right' });
            }

            doc.save(`Laporan-Penjualan-${formData.startDate}-to-${formData.endDate}.pdf`);
            alert('✅ Laporan penjualan berhasil diunduh!');
            onClose();

        } catch (error) {
            console.error('Error generating report:', error);
            alert('❌ Gagal membuat laporan: ' + (error.message || 'Terjadi kesalahan'));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            ></div>

            {/* Modal Content */}
            <div className="relative w-full max-w-md bg-surface-dark border border-white/10 rounded-2xl shadow-2xl overflow-hidden transform transition-all scale-100">
                <div className="p-6">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h3 className="text-xl font-bold text-white">Export Laporan</h3>
                            <p className="text-sm text-slate-400">Unduh data penjualan (PDF)</p>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-1 text-slate-400 hover:text-white transition-colors"
                        >
                            <span className="material-symbols-outlined">close</span>
                        </button>
                    </div>

                    <form onSubmit={handleGenerateReport} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">Tanggal Mulai</label>
                            <input
                                type="date"
                                name="startDate"
                                value={formData.startDate}
                                onChange={handleChange}
                                className="w-full px-4 py-3 bg-slate-900/50 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">Tanggal Akhir</label>
                            <input
                                type="date"
                                name="endDate"
                                value={formData.endDate}
                                onChange={handleChange}
                                className="w-full px-4 py-3 bg-slate-900/50 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                                required
                            />
                        </div>

                        <div className="pt-2">
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-primary hover:bg-primary/90 text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-primary/25 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {loading ? (
                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                ) : (
                                    <>
                                        <span className="material-symbols-outlined">download</span>
                                        <span>Download PDF</span>
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default SalesDownloadModal;
