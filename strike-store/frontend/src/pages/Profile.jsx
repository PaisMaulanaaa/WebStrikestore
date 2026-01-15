// src/pages/Profile.jsx
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../services/api';

const Profile = () => {
    const { user, login } = useAuth(); // Assuming login or a similar method can update local user state, otherwise we might need a dedicated updateUser method in context. 
    // For now we'll assume we might need to refresh or user context updates automatically on some trigger. 
    // Actually, standard JWT flow usually requires re-login or fetching user data. 
    // We'll focus on the API calls first.

    const [name, setName] = useState(user?.name || '');
    const [email, setEmail] = useState(user?.email || ''); // Read-only usually? Or editable.

    const [passwordData, setPasswordData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage({ type: '', text: '' });
        try {
            const response = await authAPI.updateProfile({ name, email });
            // Update local user context if possible. 
            // For this demo, we'll just show success.
            setMessage({ type: 'success', text: 'Profil berhasil diperbarui!' });
        } catch (error) {
            console.error('Update profile error:', error);
            setMessage({ type: 'error', text: error.response?.data?.message || 'Gagal memperbarui profil.' });
        } finally {
            setLoading(false);
        }
    };

    const handleUpdatePassword = async (e) => {
        e.preventDefault();
        if (passwordData.newPassword !== passwordData.confirmPassword) {
            setMessage({ type: 'error', text: 'Password konfirmasi tidak sesuai.' });
            return;
        }
        setLoading(true);
        setMessage({ type: '', text: '' });
        try {
            await authAPI.updatePassword({
                currentPassword: passwordData.currentPassword,
                newPassword: passwordData.newPassword
            });
            setMessage({ type: 'success', text: 'Password berhasil ganti! Silakan login ulang.' });
            setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
        } catch (error) {
            console.error('Update password error:', error);
            setMessage({ type: 'error', text: error.response?.data?.message || 'Gagal mengganti password.' });
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteAccount = async () => {
        if (!window.confirm('ANDA YAKIN? Akun akan dihapus permanen dan tidak bisa dikembalikan!')) return;

        setLoading(true);
        try {
            await authAPI.deleteAccount();
            alert('Akun berhasil dihapus. Sampai jumpa!');
            // Force logout / redirect
            window.location.href = '/login';
        } catch (error) {
            console.error('Delete account error:', error);
            alert(error.response?.data?.message || 'Gagal menghapus akun.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex-1 flex flex-col min-w-0 transition-all duration-300 bg-gradient-to-b from-[#0f172a] to-[#0b1120] min-h-screen">
            {/* Header */}
            <div className="sticky top-0 z-20 glass-nav border-b border-slate-800/60 px-6 py-4 md:px-10 h-16 flex items-center">
                <h1 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
                    <span className="material-icons-outlined text-blue-500">person</span>
                    Pengaturan Akun
                </h1>
            </div>

            <div className="max-w-4xl mx-auto px-6 py-8 w-full space-y-8">

                {message.text && (
                    <div className={`p-4 rounded-xl border ${message.type === 'success' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'bg-red-500/10 border-red-500/20 text-red-400'} flex items-center gap-3`}>
                        <span className="material-icons-outlined">{message.type === 'success' ? 'check_circle' : 'error'}</span>
                        <p>{message.text}</p>
                    </div>
                )}

                {/* Profile Form */}
                <div className="bg-slate-800/40 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6 md:p-8">
                    <h2 className="text-lg font-bold text-white mb-6 border-b border-white/5 pb-4">Edit Profil</h2>
                    <form onSubmit={handleUpdateProfile} className="space-y-6 max-w-lg">
                        <div>
                            <label className="block text-sm font-medium text-slate-400 mb-2">Nama Lengkap</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-400 mb-2">Email</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-slate-500 cursor-not-allowed"
                                disabled
                                title="Email tidak dapat diubah"
                            />
                            <p className="text-xs text-slate-500 mt-2">*Email tidak dapat diubah.</p>
                        </div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="px-6 py-2.5 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                        >
                            <span className="material-icons-outlined">save</span>
                            Simpan Perubahan
                        </button>
                    </form>
                </div>

                {/* Password Form */}
                <div className="bg-slate-800/40 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6 md:p-8">
                    <h2 className="text-lg font-bold text-white mb-6 border-b border-white/5 pb-4">Ganti Password</h2>
                    <form onSubmit={handleUpdatePassword} className="space-y-6 max-w-lg">
                        <div>
                            <label className="block text-sm font-medium text-slate-400 mb-2">Password Saat Ini</label>
                            <input
                                type="password"
                                value={passwordData.currentPassword}
                                onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                                className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                required
                            />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-slate-400 mb-2">Password Baru</label>
                                <input
                                    type="password"
                                    value={passwordData.newPassword}
                                    onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                                    className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-400 mb-2">Konfirmasi Password</label>
                                <input
                                    type="password"
                                    value={passwordData.confirmPassword}
                                    onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                                    className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                    required
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="px-6 py-2.5 bg-amber-600 text-white font-medium rounded-xl hover:bg-amber-500 transition-all shadow-lg shadow-amber-600/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                        >
                            <span className="material-icons-outlined">lock_reset</span>
                            Update Password
                        </button>
                    </form>
                </div>

                {/* Delete Account */}
                <div className="bg-red-500/5 backdrop-blur-sm rounded-2xl border border-red-500/20 p-6 md:p-8">
                    <h2 className="text-lg font-bold text-red-400 mb-2">Zona Berbahaya</h2>
                    <p className="text-slate-400 text-sm mb-6">Tindakan ini tidak dapat dibatalkan. Semua data pesanan dan riwayat anda akan dihapus permanen.</p>

                    <button
                        onClick={handleDeleteAccount}
                        disabled={loading}
                        className="px-6 py-2.5 bg-red-600/10 text-red-400 font-medium rounded-xl hover:bg-red-600 hover:text-white border border-red-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                        <span className="material-icons-outlined">delete_forever</span>
                        Hapus Akun Saya
                    </button>
                </div>

            </div>
        </div>
    );
};

export default Profile;
