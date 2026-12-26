---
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

# Snap.Hutao.Extended 2.1.7.0

Periksa Dakang233 Root CA dan penerbit SnapHutaoExtended sebelum memasang aplikasi. Tutup semua versi lama, termasuk yang masih berjalan di baki sistem, sebelum membuka versi 2.1.7.0 atau lebih baru.

Jika hanya ada satu `Userdata.db`, aplikasi akan mencadangkan lalu membukanya. Jika ada beberapa, pilih berdasarkan edisi, lokasi lengkap, ukuran, dan waktu modifikasi. Membatalkan pilihan akan menutup aplikasi. Untuk lokasi lain, pilih foldernya di halaman folder data saat penyiapan atau di Pengaturan.

Basis data yang kompatibel langsung dibuka. Jika struktur lama perlu diperbarui, aplikasi menguji salinan lebih dahulu lalu menjalankan pembaruan dalam satu transaksi. Akun, akun game, catatan, riwayat permohonan, dan pengaturan tetap tersimpan. Layanan mungkin meminta verifikasi ulang.

Basis data baru disimpan di `Dokumen\Hutao`. Basis data di lokasi permanen tetap digunakan di tempatnya. Basis data di `Packages` disalin lengkap. Jika sudah ada berkas dengan nama yang sama, aplikasi membuat folder terpisah di `Snap.Hutao.Extended.Libraries`. Simpan cadangan asli bersama berkas jurnal di `Dokumen\Hutao\Snap.Hutao.Extended.Backups`. Jangan unggah ke tempat umum karena cadangan memuat informasi pribadi.

Salinan yang diimpor oleh versi 2.1.6.0 atau sebelumnya mungkin tidak berisi akun. Pilih basis data asli yang masih menyimpan catatan lengkap. Aplikasi tidak menggabungkan basis data secara otomatis. Jika kedua basis data berisi catatan baru, simpan keduanya dan jangan menimpa berkas. Jika basis data rusak, sedang digunakan, atau tidak didukung, aplikasi akan berhenti. Periksa lokasi asli dan izin akses, tutup aplikasi lain yang menggunakannya, lalu coba lagi.

[Simpan akun dan basis data](/id/advanced/msix-migration)

[Panduan instalasi](/id/quick-start) · [Riwayat versi](/id/statements/update-log) · [Laporkan masalah](/id/statements/bug-report)

[简体中文](/zh/statements/latest) · [繁體中文](/tw/statements/latest) · [English](/en/statements/latest) · [日本語](/jp/statements/latest) · [Bahasa Indonesia](/id/statements/latest) · [Русский](/ru/statements/latest)
