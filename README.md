# Blessing Store - Master Data Pelanggan

Web app mobile-first untuk menyimpan, mencari, mengedit, menghapus, menyalin dan membackup nomor/ID pelanggan berdasarkan kategori layanan.

## Penyimpanan online
Data berada di tabel `public.customers` dalam proyek Supabase Blessing Store. Akses dibatasi melalui RLS kepada akun pemilik dengan email terverifikasi. File backup tidak disimpan di GitHub. Masuk dengan akun pemilik, lalu muat ulang untuk melihat perubahan dari perangkat lain. Perubahan hanya dapat dilakukan dengan koneksi online. Data lokal lama tidak otomatis ditimpa atau diimpor ulang.

## GitHub Pages
Source: branch `main`, folder `/ (root)`.

Alamat: https://blessing-app.github.io/Blessing-Store/

## PWA
Aplikasi mendukung pemasangan ke layar utama. Service worker membersihkan cache versi lokal lama dan tidak menyimpan HTML, Auth, API, atau data pelanggan.

## Aktivasi akun pemilik
Gunakan tombol Aktifkan akun pertama lalu konfirmasi email, atau buat akun pemilik dari Supabase Authentication. Pastikan Site URL dan Redirect URLs mengizinkan alamat website ini.
