# Panduan Setup & Aset - Belways

## 1. Cara Menjalankan di Komputer Lokal

1. Pastikan **Node.js** (disarankan v20 atau lebih baru) sudah terpasang.
2. Buka terminal di folder utama proyek ini (`company-profile`).
3. Pasang dependensi (hanya perlu sekali atau saat ada paket baru):
   ```bash
   npm install
   ```
4. Salin `.env.example` menjadi `.env.local` (brankas kecil di komputer Anda untuk menyimpan kunci rahasia agar tidak ikut ter-upload ke GitHub), lalu isi nilainya (lihat bagian Setup Google Apps Script di bawah).
5. Jalankan mode pengembangan:
   ```bash
   npm run dev
   ```
6. Buka browser ke [http://localhost:3000](http://localhost:3000).
7. Untuk memeriksa kesiapan produksi (build):
   ```bash
   npm run build
   ```

---

## 2. Setup Database Google Spreadsheet & Apps Script (Step 2)

> **Mengapa ada Apps Script di antara Next.js dan Google Spreadsheet?**
> Browser tidak pernah memanggil Apps Script secara langsung. Hanya server Next.js yang menghubungi Apps Script memakai token rahasia bersama (`APPS_SCRIPT_SECRET`), supaya data pengguna dan spreadsheet tidak bisa diakses sembarang orang dari browser.

### Langkah Setup Pertama Kali
1. Buat **Google Spreadsheet** baru di Google Drive Anda (misalnya beri nama `Belways Database`).
2. Di spreadsheet tersebut, buka menu **Extensions > Apps Script**.
3. File `code.gs` dan `setup.gs` di root proyek sengaja **tidak ikut ke GitHub** (tercatat di `.gitignore`). Salin isinya ke editor Apps Script:
   - Ganti seluruh isi file `Code.gs` di editor Apps Script dengan isi file `code.gs` dari proyek ini.
   - Klik ikon **`+` (Add a file) > Script**, beri nama `setup`, lalu tempel seluruh isi file `setup.gs`.
4. Simpan proyek Apps Script (`Ctrl + S`).
5. Di editor Apps Script, pilih fungsi **`initTables`** pada dropdown di toolbar atas, lalu klik **Run** (izinkan akses saat diminta).
   - Fungsi ini otomatis membuat sheet **`Roles`**, **`Users`**, dan **`News`** beserta header kolomnya, role awal (`admin` dan `user`), 3 artikel awal, serta akun admin awal.
   - Fungsi ini bersifat **idempoten** (aman dijalankan berulang kali; tidak akan menduplikasi atau menimpa data yang sudah ada).
6. Atur token rahasia di Apps Script:
   - Buka menu **Project Settings** (ikon roda gigi di panel kiri) → gulir ke **Script Properties** → klik **Add script property**.
   - **Property:** `APPS_SCRIPT_SECRET`
   - **Value:** string acak panjang (minimal 32 karakter, misalnya `belways-rahasia-panjang-2026-xyz...`).
7. Deploy sebagai Web App:
   - Klik tombol biru **Deploy > New deployment**.
   - Klik ikon roda gigi di samping *Select type* → pilih **Web app**.
   - **Execute as:** `Me` (akun Google Anda).
   - **Who has access:** `Anyone`.
   - Klik **Deploy**, lalu salin **Web app URL** (yang berakhiran `/exec`).
8. Buka `.env.local` di proyek Next.js dan isi:
   ```env
   APPS_SCRIPT_URL=https://script.google.com/macros/s/.../exec
   APPS_SCRIPT_SECRET=nilai_sama_persis_dengan_Script_Properties
   AUTH_SECRET=kunci_acak_lain_minimal_32_karakter
   ```

### Cara Memperbarui Deployment Apps Script Saat Kode Berubah
Jika di kemudian hari Anda mengubah `code.gs` atau `setup.gs` di editor Apps Script:
1. Klik **Deploy > Manage deployments**.
2. Klik ikon pensil (**Edit**) pada deployment Web App yang aktif.
3. Pada dropdown **Version**, pilih **New version** (wajib, jika tidak perubahan kode tidak akan aktif!).
4. Klik **Deploy**. URL `/exec` tetap sama sehingga `.env.local` dan Vercel tidak perlu diubah.

---

## 3. Akun Admin Awal & Peringatan Keamanan

Fungsi `initTables()` otomatis membuat akun admin awal:
- **Email:** `admin@gmail.com`
- **Password:** `123456` (disimpan sebagai hash bcrypt, bukan teks asli)

> **PERINGATAN PENTING:** Kredensial awal ini lemah dan bersifat standar. **Wajib ganti password admin** melalui halaman Dashboard (`tab Ganti Password`) sebelum website dipublikasikan ke internet!

---

## 4. Catatan Penting Media Upload (`public/uploads/`)

- Saat ini thumbnail berita yang diunggah lewat Dashboard disimpan secara lokal di folder `public/uploads/`, dan hanya path-nya (`/uploads/nama-file.jpg`) yang dicatat ke Google Spreadsheet. Folder `public/uploads/*` sudah dimasukkan ke `.gitignore`.
- **Batasan di Vercel:** Di mode development (komputer sendiri), upload ke folder lokal berfungsi normal. Namun saat nanti di-deploy ke **Vercel**, disk server bersifat sementara dan hanya-baca (*ephemeral/read-only*), sehingga file upload lokal tidak akan bertahan.
- Karena itu, penyimpanan dibungkus dalam satu modul ([src/lib/storage.ts](../src/lib/storage.ts)) dengan fungsi `saveFile` dan `deleteFile`. Pada **Step 4**, kita akan menawarkan migrasi ke penyimpanan cloud (seperti Vercel Blob, Cloudinary, atau Google Drive) hanya dengan memperbarui modul tersebut.

---

## 5. Daftar Gambar Dummy (`public/images/`) & Ukuran Ideal

| File | Kegunaan | Ukuran Ideal (Rasio) |
|---|---|---|
| `public/images/belways-logo.svg` | Logo utama di Navbar, Footer, dan Favicon | `128 × 128 px` (1:1 / SVG vektor) |
| `public/images/hero-office.svg` | Gambar utama pada bagian Hero | `1200 × 900 px` (4:3 / landscape) |
| `public/images/about-team.svg` | Foto tim profesional pada bagian Tentang Kami | `1000 × 920 px` (hampir 1:1 / 5:4) |
| `public/images/news-cloud.svg` | Thumbnail artikel berita ke-1 (Cloud Tech) | `1200 × 675 px` (16:9) |
| `public/images/news-security.svg` | Thumbnail artikel berita ke-2 (Keamanan Siber) | `1200 × 675 px` (16:9) |
| `public/images/news-ai.svg` | Thumbnail artikel berita ke-3 (AI Terapan) | `1200 × 675 px` (16:9) |
