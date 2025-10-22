## E-Learning Sekolah – Sesi 1 (Struktur Dasar & Role Pengguna)

Aplikasi web e-learning dengan login berbasis role: Admin, Guru, dan Siswa.

### Fitur yang tersedia (Sesi 1)
- Login saja (tanpa register umum). Admin default sudah disediakan.
- Admin dapat menambah akun Guru dan Siswa dari dashboard.
- Akses berbasis role dan dashboard berbeda per role.
- Navigasi sidebar + topbar dengan nama pengguna dan tombol logout.
- UI clean, modern, dan responsif menggunakan Tailwind CSS.

### Teknologi
- Backend: Node.js + Express, JWT
- Frontend: React (Vite) + Tailwind CSS
- Storage sederhana: file JSON lokal (sementara untuk sesi 1)

### Menjalankan secara lokal
1) Server (port 4000)
```
cd server
cp .env.example .env   # opsional: ubah JWT_SECRET
npm install
npm run dev
```

2) Client (port 5173, proxy ke server)
```
cd client
npm install
npm run dev
```

3) Login Admin awal
- Email: `admin@school.local`
- Password: `Admin123!`

### Catatan
- Endpoint penting:
  - `POST /api/auth/login` – login dan mendapatkan JWT.
  - `GET /api/auth/me` – profil dari token.
  - `GET /api/admin/users` – daftar guru & siswa (admin saja).
  - `POST /api/admin/users` – tambah guru/siswa (admin saja).
  - `GET /api/teacher/classes` – kelas yang dia ampu (guru).
  - `GET /api/student/overview` – jadwal, tugas, nilai (siswa).

Lanjut Sesi 2: fitur Absensi & Penilaian Siswa.
