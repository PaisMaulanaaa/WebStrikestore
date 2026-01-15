// src/pages/MyOrders.jsx
import { useEffect, useState } from 'react';
import { ordersAPI } from '../services/api';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await ordersAPI.getMyOrders();
      setOrders(response.data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelOrder = async (orderId) => {
    if (!window.confirm('Apakah Anda yakin ingin membatalkan pesanan ini?')) {
      return;
    }

    try {
      await ordersAPI.cancel(orderId);
      alert('✅ Pesanan berhasil dibatalkan');
      fetchOrders();
    } catch (error) {
      console.error('Error canceling order:', error);
      alert('❌ Error: ' + (error.response?.data?.message || 'Gagal membatalkan pesanan'));
    }
  };

  const handleDownloadReceipt = (orderId) => {
    const order = orders.find(o => o.id === orderId);
    if (!order) return;

    try {
      const doc = new jsPDF();

      // -- Header Section --
      // Logo text (simulating logo)
      doc.setFontSize(24);
      doc.setTextColor(0, 0, 0); // Black
      doc.setFont("helvetica", "bold");
      doc.text("Strike Store", 105, 20, { align: "center" });

      doc.setFontSize(10);
      doc.setTextColor(50, 50, 50); // Dark Grey
      doc.setFont("helvetica", "normal");
      doc.text("Solusi Peralatan Pancing Profesional & Terlengkap", 105, 27, { align: "center" });
      doc.text("Jakarta, Indonesia | info@strikestore.com", 105, 32, { align: "center" });

      // Divider line
      doc.setDrawColor(0); // Black
      doc.line(15, 38, 195, 38);

      // -- Receipt Title --
      doc.setFontSize(16);
      doc.setTextColor(0, 0, 0);
      doc.setFont("helvetica", "bold");
      doc.text("KUITANSI PEMBAYARAN", 105, 50, { align: "center" });

      // -- Order Information --
      doc.setFontSize(10);
      doc.setFont("helvetica", "normal");

      // Left side info
      doc.text("No. Order", 15, 65);
      doc.text(`: #${order.id.substring(0, 8).toUpperCase()}`, 40, 65);

      doc.text("Tanggal", 15, 71);
      doc.text(`: ${new Date(order.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}`, 40, 71);

      // Right side info (Status)
      const statusX = 140;
      doc.text("Status", statusX, 65);
      doc.setTextColor(0, 0, 0); // Black for status too
      doc.text(`: ${order.status.toUpperCase()}`, statusX + 20, 65);

      doc.setTextColor(0); // Reset color to black

      // -- Items Table --
      const tableColumn = ["No", "Nama Produk", "Harga Satuan", "Qty", "Subtotal"];
      const tableRows = [];

      order.items.forEach((item, index) => {
        const productData = [
          index + 1,
          item.productName,
          `Rp ${item.price.toLocaleString('id-ID')}`,
          item.quantity,
          `Rp ${(item.price * item.quantity).toLocaleString('id-ID')}`
        ];
        tableRows.push(productData);
      });

      autoTable(doc, {
        head: [tableColumn],
        body: tableRows,
        startY: 85,
        theme: 'plain', // Use plain or grid with black styles
        styles: {
          fontSize: 9,
          cellPadding: 4,
          overflow: 'linebreak',
          textColor: 0, // Black text
          lineColor: 0, // Black lines
          lineWidth: 0.1,
        },
        headStyles: {
          fillColor: [240, 240, 240], // Light grey header background
          textColor: 0, // Black text
          fontStyle: 'bold',
          halign: 'center',
          lineWidth: 0.1,
          lineColor: 0
        },
        columnStyles: {
          0: { halign: 'center', cellWidth: 15 }, // No
          2: { halign: 'right' }, // Harga
          3: { halign: 'center' }, // Qty
          4: { halign: 'right', fontStyle: 'bold' }  // Subtotal
        },
      });

      // -- Calculation Section --
      const finalY = doc.lastAutoTable.finalY + 10;

      // box for totals
      doc.setFillColor(250, 250, 250);
      doc.rect(130, finalY - 5, 65, 25, 'F');

      doc.setFontSize(10);
      doc.setTextColor(0, 0, 0);
      doc.text("TOTAL BAYAR", 135, finalY + 10);

      doc.setFontSize(14);
      doc.setFont("helvetica", "bold");
      doc.setTextColor(0, 0, 0); // Black
      doc.text(`Rp ${order.totalPrice.toLocaleString('id-ID')}`, 190, finalY + 10, { align: "right" });

      // -- Footer --
      const pageHeight = doc.internal.pageSize.height;
      doc.setFontSize(9);
      doc.setTextColor(50, 50, 50);
      doc.setFont("helvetica", "italic");
      doc.text("Terima kasih telah berbelanja di Strike Store.", 105, pageHeight - 20, { align: "center" });
      doc.text("Barang yang sudah dibeli tidak dapat ditukar atau dikembalikan.", 105, pageHeight - 15, { align: "center" });

      doc.save(`Kuitansi-StrikeStore-${order.id.substring(0, 8)}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('❌ Gagal membuat kuitansi');
    }
  };

  const getStatusStyles = (status) => {
    switch (status) {
      case 'pending':
        return { badge: 'bg-amber-500/10 text-amber-400 border-amber-500/20', dot: 'bg-amber-500 animate-pulse', text: 'Menunggu Konfirmasi' };
      case 'completed':
        return { badge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20', dot: 'bg-emerald-500', text: 'Selesai' };
      case 'cancelled':
        return { badge: 'bg-red-500/10 text-red-400 border-red-500/20', dot: 'bg-red-500', text: 'Dibatalkan' };
      case 'packing':
        return { badge: 'bg-blue-500/10 text-blue-400 border-blue-500/20', dot: 'bg-blue-500', text: 'Dikemas' };
      case 'shipped':
        return { badge: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20', dot: 'bg-indigo-500', text: 'Dikirim' };
      default:
        return { badge: 'bg-slate-500/10 text-slate-400 border-slate-500/20', dot: 'bg-slate-500', text: status };
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-[#0f172a]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col min-w-0 transition-all duration-300 bg-gradient-to-b from-[#0f172a] to-[#0b1120] min-h-screen">
      {/* Header Removed */}

      <div className="max-w-7xl mx-auto px-6 py-8 md:px-10 w-full">
        {orders.length === 0 ? (
          <div className="text-center py-20 bg-slate-800/20 rounded-2xl border border-slate-800 border-dashed">
            <span className="material-icons-outlined text-6xl text-slate-600 mb-4">shopping_cart</span>
            <p className="text-slate-400 text-lg">Belum ada pesanan</p>
            <a
              href="/products"
              className="mt-4 inline-flex items-center gap-2 px-6 py-2.5 bg-primary text-white rounded-xl hover:bg-blue-500 transition font-medium shadow-lg shadow-blue-600/20"
            >
              <span className="material-icons-outlined text-lg">add_shopping_cart</span>
              Mulai Belanja
            </a>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map(order => {
              const statusStyle = getStatusStyles(order.status);
              return (
                <div key={order.id} className="bg-slate-800/40 backdrop-blur-sm rounded-2xl border border-slate-700/50 overflow-hidden hover:shadow-lg transition-all duration-300">
                  {/* Order Header */}
                  <div className="p-4 md:p-6 bg-slate-800/30 border-b border-white/5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-3">
                        <span className="text-base font-bold text-white">#{order.id.substring(0, 8).toUpperCase()}</span>
                        <span className="text-xs text-slate-500 px-2 py-0.5 bg-slate-800 rounded border border-slate-700">{order.id}</span>
                      </div>
                      <div className="flex items-center text-sm text-slate-400 gap-2">
                        <span className="material-icons-outlined text-sm">calendar_today</span>
                        {new Date(order.createdAt).toLocaleDateString('id-ID', {
                          day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit'
                        })}
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border shadow-sm ${statusStyle.badge}`}>
                        <span className={`w-1.5 h-1.5 rounded-full mr-2 ${statusStyle.dot}`}></span>
                        {statusStyle.text}
                      </span>
                    </div>
                  </div>

                  {/* Order Items */}
                  <div className="p-4 md:p-6">
                    <div className="space-y-4">
                      {order.items.map((item, index) => (
                        <div key={index} className="flex gap-4 items-center">
                          <div className="w-16 h-16 rounded-xl bg-slate-700/50 flex-shrink-0 flex items-center justify-center border border-white/5">
                            {/* Placeholder for product image if not available */}
                            <span className="material-icons-outlined text-slate-500">inventory_2</span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-slate-200 truncate">{item.productName}</p>
                            <p className="text-sm text-slate-500">Qty: {item.quantity} x Rp {item.price.toLocaleString('id-ID')}</p>
                          </div>
                          <p className="font-semibold text-white whitespace-nowrap">
                            Rp {(item.price * item.quantity).toLocaleString('id-ID')}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Order Footer / Total & Actions */}
                    <div className="mt-6 pt-6 border-t border-white/5 flex flex-col md:flex-row justify-between items-end md:items-center gap-4">
                      <div>
                        <p className="text-sm text-slate-400">Total Pembayaran</p>
                        <p className="text-2xl font-bold text-white">Rp {order.totalPrice.toLocaleString('id-ID')}</p>
                      </div>

                      <div className="flex gap-3 w-full md:w-auto">
                        <button
                          onClick={() => handleDownloadReceipt(order.id)}
                          className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-slate-700/50 text-slate-300 rounded-xl hover:bg-slate-700 hover:text-white transition font-medium border border-white/5"
                        >
                          <span className="material-icons-outlined text-lg">download</span>
                          Kuitansi
                        </button>

                        {order.status === 'pending' && (
                          <button
                            onClick={() => handleCancelOrder(order.id)}
                            className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-red-500/10 text-red-400 rounded-xl hover:bg-red-500 hover:text-white transition font-medium border border-red-500/20"
                          >
                            <span className="material-icons-outlined text-lg">cancel</span>
                            Batalkan
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyOrders;