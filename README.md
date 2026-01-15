# Strike Store - Toko Alat Pancing Online

Aplikasi e-commerce untuk toko alat pancing dengan fitur lengkap untuk customer dan admin.

---

## 🚀 Tech Stack

### **Frontend:**
- React 18  
- Vite  
- TailwindCSS  
- React Router DOM  
- Axios  
- Lucide React (Icons)

### **Backend:**
- ASP.NET Core 9.0  
- MongoDB  
- JWT Authentication  
- BCrypt (Hashing Password)  
- QuestPDF (Pembuatan Struk / Invoice)

---

## 📁 Project Structure

```
mancing-strike/
├── frontend/               # Frontend React
│   ├── src/
│   │   ├── components/    # Komponen React
│   │   ├── context/       # Context API (Auth, Cart)
│   │   ├── pages/         # Halaman Aplikasi
│   │   └── services/      # Layanan API
│   └── public/            # Aset Statis (logo.png)
│
└── backend/               # Backend ASP.NET Core
    └── MancingStrike.API/
        ├── Controllers/   # Controller API
        ├── Models/        # Model Data
        └── Services/      # Logika Bisnis
```

---

## ⚙️ Konfigurasi

### **Database:**
- **Name:** `mancing_strike_db`
- **Connection:** `mongodb://localhost:27017`

### **JWT Settings:**
- **Secret:** Configured in `appsettings.json`
- **Expiry:** 1440 minutes (24 hours)

### **Ports:**
- **Frontend:** http://localhost:5173
- **Backend:** http://localhost:5281

---

## 🏃 Cara Jalankan Web

### **Prasyarat:**
- Node.js (v18+)
- .NET 9.0 SDK
- MongoDB (running on localhost:27017)

### **1. Mulai Backend:**
```powershell
cd backend/MancingStrike.API
dotnet restore
dotnet build
dotnet run
```

Backend Berjalan di : `http://localhost:5281`

### **2. Mulai Frontend:**
```powershell
cd frontend
npm install
npm run dev
```

Frontend Berjalan di : `http://localhost:5173`

### **3. Buka Browser:**
```
http://localhost:5173
```

---

## 👤 User Roles

### **Customer:**
- Melihat daftar produk
- Menambahkan produk ke keranjang
- Melakukan checkout
- Melihat riwayat pesanan
- Mengunduh struk pembelian (PDF)

### **Admin:**
- Mengelola produk (CRUD)
- Melihat seluruh pesanan
- Memperbarui status pesanan
- Melihat statistik penjualan
- Membuat laporan penjualan

---

## 📦 Features

### **Customer Fitur:**
- ✅ Registrasi & login pengguna
- ✅ Melihat produk berdasarkan kategori
- ✅ Keranjang belanja
- ✅ Checkout dengan informasi pengiriman
- ✅ Riwayat pesanan
- ✅ Unduh struk pembelian (PDF)

### **Admin Fitur:**
- ✅ Dashboard statistik
- ✅ Manajemen produk (Tambah, Lihat, Ubah, Hapus)
- ✅ Manajemen pesanan
- ✅ Update status pesanan
- ✅ Laporan penjualan

### **Fitur Umum:**
- ✅ Autentikasi JWT
- ✅ Hashing password (BCrypt)
- ✅ Desain responsif
- ✅ Protected routes
- ✅ Integrasi MongoDB

---

## 🎨 Branding

- **Name:** Strike Store
- **Logo:** `frontend/public/logo.png` (40-48px pada UI)
- **Email:** info@strikeshop.com
- **Colors:** Tema Utama Biru

---

## 📝 API Endpoints

### **Auth:**
- `POST /api/auth/register` - Registrasi pengguna baru
- `POST /api/auth/login` - Login pengguna

### **Produk:**
- `GET /api/products` - Mengambil semua produk
- `GET /api/products/{id}` - Mengambil produk berdasarkan ID
- `POST /api/products` - Menambahkan produk (Admin)
- `PUT /api/products/{id}` - Mengubah produk (Admin)
- `DELETE /api/products/{id}` - Menghapus produk (Admin)

### **Pesanan:**
- `GET /api/orders` - Mengambil pesanan pengguna
- `POST /api/orders` - Membuat pesanan baru
- `GET /api/orders/{id}/receipt` - Mengunduh struk pesanan (PDF)

### **Admin:**
- `GET /api/admin/orders` - Mengambil semua pesanan
- `PUT /api/admin/orders/{id}/status` - Update status pesanan
- `GET /api/admin/statistics` - Statistik dashboard admin

---

## 🔐 Environment Variables

### **Backend (appsettings.json):**
```json
{
  "MongoDBSettings": {
    "ConnectionString": "mongodb://localhost:27017",
    "DatabaseName": "mancing_strike_db"
  },
  "JwtSettings": {
    "Secret": "YourSecretKey",
    "Issuer": "StrikeShopAPI",
    "Audience": "StrikeShopClient",
    "ExpiryInMinutes": 1440
  }
}
```

---

## 📄 Lisensi

Proyek ini dibuat untuk keperluan pembelajaran.

---

## 👨‍💻 Development

### **Build Frontend:**
```powershell
cd frontend
npm run build
npm run dev
```

### **Build Backend:**
```powershell
cd backend/MancingStrike.API
dotnet build --configuration Release
dotnet run
```
---

*Last Updated: January 2026*

