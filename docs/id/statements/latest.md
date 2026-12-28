---
description: "Pembaruan ini memulihkan injeksi game biasa dengan otorisasi server waktu nyata. Fitur ini nonaktif secara default dan memerlukan akun Hu Tao Cloud yang terdaftar serta masuk dengan persetujuan server."
comment: false
externalLinkIcon: false
index: false
sidebar: false
navbar: false
footer: false
copyright: false
editLink: false
breadcrumbExclude: true
breadcrumb: false
lastUpdated: false
contributors: false
backToTop: false
pageInfo: false
---

# 2.1.11.0 Release

Pembaruan ini memulihkan **injeksi game biasa dengan otorisasi server waktu nyata**. Fitur ini nonaktif secara default dan memerlukan akun Hu Tao Cloud yang terdaftar serta masuk dengan persetujuan server. Embedded Yae tetap memakai persetujuan terpisah.

## 🎉 Fitur Baru

- **【🎉Baru】** Injeksi game biasa nonaktif secara default. Sebelum setiap peluncuran, klien menanyakan server secara waktu nyata dan mengunduh berkas injeksi hanya jika injeksi diaktifkan secara global atau untuk perangkat ini. Saat offline, keluar akun, tidak berwenang, atau server tidak dapat dijangkau, game dimulai secara normal.
- **【🎉Baru】** Server mendukung mode nonaktif global, aktif global, dan daftar putih perangkat. Otorisasi terikat pada akun Hu Tao Cloud dan perangkat. Status serta unduhan memerlukan kredensial yang valid, dan perubahan berlaku segera.
- **【🎉Baru】** Klien hanya memuat plugin injeksi dengan tanda tangan Authenticode valid dari sertifikat tepercaya dan memverifikasi hash artefak server serta lisensi jangka pendek. Berkas injeksi memakai cache khusus yang dibersihkan otomatis sepuluh menit setelah startup klien selesai.

## Catatan Penggunaan

Dari 2.1.10.0, gunakan Periksa pembaruan tanpa menghapus atau memigrasikan `Userdata.db`. Sakelar injeksi hanya tersedia selama otorisasi server valid; pengaturan lama tidak melewati pemeriksaan waktu nyata. Peluncuran normal dan Embedded Yae tetap independen.

[Catatan Perubahan Lengkap](/id/statements/update-log)

[Simpan akun dan basis data](/id/advanced/msix-migration)

[Panduan instalasi](/id/quick-start) · [Laporkan masalah](/id/statements/bug-report)

[简体中文](/zh/statements/latest) · [繁體中文](/tw/statements/latest) · [English](/en/statements/latest) · [日本語](/jp/statements/latest) · [Bahasa Indonesia](/id/statements/latest) · [Русский](/ru/statements/latest)