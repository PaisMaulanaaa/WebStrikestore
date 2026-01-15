import { useEffect, useState } from 'react';
import { adminAPI } from '../../services/api';

const CustomerManagement = () => {
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchCustomers();
    }, []);

    const fetchCustomers = async () => {
        try {
            const response = await adminAPI.getCustomers();
            // Ensure we handle the response correctly based on API structure
            setCustomers(Array.isArray(response.data) ? response.data : []);
        } catch (error) {
            console.error('Error fetching customers:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex-1 p-6 lg:p-10 font-display text-slate-100">
            <div className="max-w-7xl mx-auto flex flex-col gap-8">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-black text-white tracking-tight mb-1">Pelanggan</h1>
                        <p className="text-slate-400">Daftar semua pelanggan yang terdaftar.</p>
                    </div>
                    <div className="flex items-center gap-3 bg-surface-dark border border-white/10 rounded-xl px-4 py-2">
                        <span className="material-symbols-outlined text-slate-400">group</span>
                        <span className="text-white font-bold">{customers.length}</span>
                        <span className="text-sm text-slate-500">Total Pelanggan</span>
                    </div>
                </div>

                {loading ? (
                    <div className="flex justify-center items-center py-20">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                    </div>
                ) : (
                    <div className="bg-surface-dark border border-white/10 rounded-xl overflow-hidden shadow-lg">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="border-b border-white/10 bg-slate-900/50 text-xs uppercase tracking-wider text-slate-500 font-semibold">
                                        <th className="px-6 py-4">Pelanggan</th>
                                        <th className="px-6 py-4">Email</th>
                                        <th className="px-6 py-4">Tanggal Bergabung</th>
                                        <th className="px-6 py-4 text-center">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/10 text-sm">
                                    {customers.length > 0 ? (
                                        customers.map((customer) => (
                                            <tr key={customer.id} className="group hover:bg-white/5 transition-colors">
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-4">
                                                        <div className="w-10 h-10 rounded-full bg-slate-800 border border-white/10 flex items-center justify-center text-white font-bold text-sm">
                                                            {(customer.name || 'U').charAt(0).toUpperCase()}
                                                        </div>
                                                        <div className="font-medium text-white group-hover:text-primary transition-colors">
                                                            {customer.name || 'Unknown'}
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-slate-300">
                                                    {customer.email}
                                                </td>
                                                <td className="px-6 py-4 text-slate-400">
                                                    {customer.createdAt ? new Date(customer.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) : '-'}
                                                </td>
                                                <td className="px-6 py-4 text-center">
                                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                                                        Active
                                                    </span>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="4" className="px-6 py-10 text-center text-slate-500">
                                                Belum ada data pelanggan.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CustomerManagement;
