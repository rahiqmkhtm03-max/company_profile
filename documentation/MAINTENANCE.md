# Maintenance Log - Belways

## Backlog Fitur
- [ ] Migrasi penyimpanan upload gambar (`src/lib/storage.ts`) ke cloud storage sebelum trafik production tinggi (Vercel Blob / Cloudinary / Google Drive)
- [ ] Integrasi pengiriman email otomatis untuk form konsultasi di landing page (opsional)
- [ ] Sistem pemesanan & QRIS (jika suatu saat dibutuhkan)

## Bug Diketahui
- Belum ada bug tercatat.

## Riwayat Perubahan
- 2026-12-02: Inisiasi proyek Belways & ekstraksi sistem desain *Corporate Tech Modernist*.
- 2026-12-02: Step 1 selesai — Landing page (Hero, About, Service, Berita, Contact + Google Maps embed), halaman `/berita`, dan dokumentasi awal.
- 2026-12-02: Step 2 selesai — Autentikasi (`/masuk`, `/daftar`, `/profil`), Dashboard Admin (`/dashboard`), manajemen user & role, CRUD berita, upload media lokal, serta `code.gs` & `setup.gs`.
- 2026-12-02: Step 3 dilewati sesuai konfirmasi pengguna; masuk Step 4 (QA rilis, panduan deploy Vercel, dan setup log maintenance).

## Catatan Update Apps Script
Setiap kali ada perubahan pada `code.gs` atau `setup.gs`:
1. Salin kode terbaru ke editor Google Apps Script.
2. Buka **Deploy > Manage deployments** → klik ikon pensil (**Edit**) → pilih **New version** → **Deploy**.
