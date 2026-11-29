# AnesthHub — panduan pemasangan dari nol

Isi zip:
- **`untuk-github/`** berisi situs lengkap: `index.html`, `.nojekyll`, `css/`, `js/` (24 berkas, termasuk `config.js`), dan panduan ini.
- **`untuk-supabase/supabase-setup.sql`** berisi seluruh database.

`js/config.js` sudah terisi alamat dan kunci publik Supabase Anda (`pzasifiyvhuglsqeydjn`). Kunci *publishable* memang aman berada di repositori publik, karena data tetap dijaga aturan RLS di database.

## 1. Buat repositori GitHub baru

1. Buka github.com, lalu pilih **New repository**. Beri nama misalnya `anesthhub`, pilih **Public**, lalu **Create repository**.
2. Pilih **uploading an existing file**.
3. Buka folder `untuk-github` di komputer, pilih **semua isinya**, lalu seret ke halaman unggah. Isinya: `index.html`, `.nojekyll`, `PANDUAN.md`, folder `css`, dan folder `js`.
   - Berkas `.nojekyll` tersembunyi di Mac dan Windows. Tampilkan dulu berkas tersembunyi:
     - Mac: tekan Cmd + Shift + .
     - Windows: View → Hidden items.
   - Bila `.nojekyll` tetap tidak bisa diunggah, situs tetap berjalan.
4. Tekan **Commit changes**. Pastikan di halaman depan repositori terlihat `index.html`, `css`, dan `js`.
5. Buka **Settings → Pages**. Pada **Source** pilih **Deploy from a branch**, lalu pilih cabang `main` dan folder `/ (root)`. Tekan **Save**.
6. Setelah 1–2 menit, alamat situs muncul, misalnya `https://golearninghub.github.io/anesthhub/`.

## 2. Supabase

1. **SQL Editor → New query**: tempel seluruh isi `supabase-setup.sql`, lalu tekan **Run**.
   - Bila sebelumnya sudah pernah dijalankan, menjalankannya lagi tetap aman. Data tidak terhapus.
   - Matikan terjemahan otomatis browser sebelum menempel.
2. **Otentikasi → Konfigurasi URL**: isi **Site URL** dan **Redirect URLs** dengan alamat situs yang baru (langkah 1.6).
3. **Otentikasi → Masuk / Penyedia → Email**: matikan **Confirm email**.
4. **Otentikasi → Attack Protection**: nyalakan **Leaked password protection** (disarankan).

## 3. Masuk sebagai admin

Akun **muhammadrafiramadhani10@gmail.com** dan **rafipro488@gmail.com** otomatis menjadi admin.

1. Masuk dengan salah satu akun tersebut. Bila belum punya akun, pilih **Daftar**.
2. Menu **Panel admin** akan muncul di sidebar.
3. Saat admin masuk pertama kali, konten bawaan otomatis terisi.

## Bila muncul kotak merah di halaman masuk

Pesan di kotak merah menyebut penyebabnya secara langsung:
- **`config.js` tidak ditemukan**: berkas `js/config.js` belum terunggah.
- **Pustaka gagal dimuat**: jaringan atau pemblokir iklan memblokir CDN. Coba jaringan lain.
- **Berkas belum terunggah**: unggah ulang folder `js`.

Jangan membuka `index.html` langsung dari komputer. Selalu buka lewat alamat GitHub Pages.
