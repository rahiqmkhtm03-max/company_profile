# Progres Proyek - Belways

Terakhir diperbarui: 2026-12-02
Posisi saat ini: **Step 4 - Deploy & Maintenance**

## Checklist
- [x] Inisiasi (data usaha & desain terkumpul)
- [x] STEP 1 - Landing page
  - [x] Hero (`src/components/HeroSection.tsx`)
  - [x] About (`src/components/AboutSection.tsx`)
  - [x] Service (`src/components/ServicesSection.tsx`)
  - [x] Berita/Post (`src/components/NewsSection.tsx`, `/berita`, `/berita/[slug]`)
  - [x] Contact + Google Maps (`src/components/ContactSection.tsx` dengan `iframe` embed resmi)
  - [x] Responsif & aksesibilitas dicek (breakpoint 375px/768px/1280px, fokus keyboard, label form, `alt` gambar, rute & aset terverifikasi HTTP 200)
  - [x] Dikonfirmasi pengguna
- [x] STEP 2 - User management & dashboard
  - [x] Apps Script (`code.gs`, `setup.gs`) + inisiasi tabel idempoten (`initTables()`)
  - [x] Login (`/masuk`), Register (`/daftar`), & Ganti Password (`/profil` & Dashboard)
  - [x] Role `admin` & `user` (dilindungi middleware & pengecekan role di server)
  - [x] Dashboard (`/dashboard`): manajemen user, manajemen role, CRUD berita + pratinjau
  - [x] Upload media lokal (`public/uploads/` via `src/lib/storage.ts`)
  - [x] Dikonfirmasi pengguna
- [x] STEP 3 - Pemesanan (dilewati — belum membutuhkan sistem pemesanan/booking di dalam aplikasi)
  - [x] Dikonfirmasi pengguna
- [ ] STEP 4 - Deploy & maintenance
  - [ ] Deploy ke Vercel
  - [ ] Dikonfirmasi pengguna

## Catatan & Keputusan
- Menggunakan **Next.js 15 (App Router) + TypeScript + Tailwind CSS v4** agar kompatibel penuh dengan Vercel.
- Arsitektur database memakai `Browser -> Next.js API Route -> Google Apps Script -> Google Spreadsheet` agar spreadsheet dan token rahasia tidak pernah terekspos ke browser.
- `code.gs`, `setup.gs`, `.env*` (kecuali `.env.example`), dan `public/uploads/*` sudah dimasukkan ke `.gitignore`.
- **Peringatan Keamanan:** Akun admin awal (`admin@gmail.com` / `123456`) disimpan sebagai hash bcrypt di `setup.gs`. Wajib ganti password admin sebelum publikasi.
- **Catatan Penting Media:** Upload lokal ke `public/uploads/` berjalan di komputer lokal, namun disk production Vercel bersifat sementara (*ephemeral/read-only*). Pada Step 4 akan ditawarkan migrasi ke cloud storage lewat `src/lib/storage.ts`.
- Hasil pengujian Step 2: `npm run lint` lolos tanpa warning/error, `npm run build` sukses, `initTables()` teruji idempoten 2x tanpa duplikasi, serta seluruh alur login/register/RBAC/upload/CRUD berita lolos uji end-to-end dengan simulator Apps Script lokal.

## Cara Menjalankan
Lihat panduan lengkap setup Google Spreadsheet, Apps Script, dan `.env.local` di [SETUP.md](./SETUP.md).
Singkatnya:
1. Ikuti langkah setup Apps Script & `.env.local` di [SETUP.md](./SETUP.md).
2. Jalankan `npm run dev` (atau `npm run start` untuk hasil build produksi).
3. Buka [http://localhost:3000](http://localhost:3000).
