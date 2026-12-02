# Keputusan Desain & Teknis - Belways

## 1. Ekstraksi Sistem Desain (Corporate Tech Modernist)
Sumber acuan: `design-reference/stitch_belways_company_profile_landing_page/stitch_belways_company_profile_landing_page/corporate_tech_modernist/DESIGN.md`

- **Palet Warna Utama:**
  - `primary`: `#004275` (Deep Navy)
  - `primary-container`: `#005a9c` (Enterprise Cobalt)
  - `secondary`: `#465f88`
  - `sky-tint`: `#A0E0EF` (Aksen pill badge & garis metrik)
  - `surface`: `#f9f9ff`, `surface-subtle`: `#F6F9FC`, `surface-card`: `#FFFFFF`
  - `on-surface`: `#111c2c`, `on-surface-variant`: `#414750`
  - `inverse-surface`: `#263142` (Footer)
- **Tipografi:**
  - Judul & Display: **Plus Jakarta Sans**
  - Isi & Label: **Inter**
- **Bentuk & Elevasi:**
  - Radius default `4px`–`8px`, pill badge `9999px`, shadow ambient halus dengan border tipis `#E2E8F0`.

## 2. Penyimpangan dari Referensi Desain & Alasannya
1. **Logo SVG Monogram "B" Latar Biru (`public/images/belways-logo.svg`):** Gambar logo di file referensi belum tersedia (`broken/external URL`). Sesuai arahan pengguna, dibuat logo huruf **B** dengan latar biru korporat agar konsisten dan siap diganti kapan saja.
2. **Gambar Dummy Lokal (`public/images/`):** Referensi HTML menggunakan URL gambar eksternal sementara. Untuk keandalan offline, performa Vercel, dan kemudahan penggantian aset oleh pengguna, seluruh gambar disiapkan sebagai aset lokal di `public/images/` dengan ukuran standar.
3. **Google Maps Embed Asli (`<iframe>`):** Referensi HTML memakai gambar peta statis. Diimplementasikan memakai `<iframe>` Google Maps resmi mengarah ke titik koordinat dari link Maps pengguna (`Jl. Jend. Sudirman Kav. 52-53 No. 60, Senayan, Jakarta Selatan`) dilengkapi atribut `title` dan `loading="lazy"`.
4. **Menu Mobile Aksesibel:** Selain mempertahankan tata letak mobile yang bersih, ditambahkan drawer menu di header mobile (`aria-expanded`, `aria-controls`, dukungan tombol `Escape`) agar navigasi lengkap tetap mudah diakses via keyboard dan pembaca layar.
5. **Halaman Berita (`/berita` dan `/berita/[slug]`):** Disiapkan sejak Step 1 menggunakan data dummy terpusat di `src/data/news.ts` agar tautan *"Baca Selengkapnya"* dan *"Lihat Semua Berita"* langsung berfungsi dan siap dihubungkan ke Google Spreadsheet di Step 2.
6. **Tombol "Masuk" di Navbar:** Diarahkan ke halaman preview `/masuk` yang menjelaskan bahwa autentikasi dan dashboard admin akan diaktifkan pada Step 2 (agar tidak ada tautan mati `#`).
