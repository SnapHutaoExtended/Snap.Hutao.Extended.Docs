---
category: [FAQ]
order: 8
comment: false
description: Simpan akun dan basis data
---

# Simpan akun dan basis data

Periksa Dakang233 Root CA dan penerbit SnapHutaoExtended sebelum memasang aplikasi. Tutup semua versi lama, termasuk yang masih berjalan di baki sistem, sebelum membuka versi 2.1.7.0 atau lebih baru.

Jika hanya ada satu `Userdata.db`, aplikasi akan mencadangkan lalu membukanya. Jika ada beberapa, pilih berdasarkan edisi, lokasi lengkap, ukuran, dan waktu modifikasi. Membatalkan pilihan akan menutup aplikasi. Untuk lokasi lain, pilih foldernya di halaman folder data saat penyiapan atau di Pengaturan.

Aplikasi memeriksa lokasi yang dikenal untuk Snap Hutao asli, Remastered, Snap.Furina, dan Extended. Basis data terakhir yang digunakan akan ditandai. Untuk beralih, pilih folder berisi `Userdata.db` di Pengaturan dan mulai ulang aplikasi. Basis data lama tetap tersimpan. `Snap.Hutao.Extended.active` mencatat lokasi yang dipilih.

Basis data yang kompatibel langsung dibuka. Jika struktur lama perlu diperbarui, aplikasi menguji salinan lebih dahulu lalu menjalankan pembaruan dalam satu transaksi. Akun, akun game, catatan, riwayat permohonan, dan pengaturan tetap tersimpan. Layanan mungkin meminta verifikasi ulang.

Basis data baru disimpan di `Dokumen\Hutao`. Basis data di lokasi permanen tetap digunakan di tempatnya. Basis data di `Packages` disalin lengkap. Jika sudah ada berkas dengan nama yang sama, aplikasi membuat folder terpisah di `Snap.Hutao.Extended.Libraries`. Simpan cadangan asli bersama berkas jurnal di `Dokumen\Hutao\Snap.Hutao.Extended.Backups`. Jangan unggah ke tempat umum karena cadangan memuat informasi pribadi.

Salinan yang diimpor oleh versi 2.1.6.0 atau sebelumnya mungkin tidak berisi akun. Pilih basis data asli yang masih menyimpan catatan lengkap. Aplikasi tidak menggabungkan basis data secara otomatis. Jika kedua basis data berisi catatan baru, simpan keduanya dan jangan menimpa berkas. Jika basis data rusak, sedang digunakan, atau tidak didukung, aplikasi akan berhenti. Periksa lokasi asli dan izin akses, tutup aplikasi lain yang menggunakannya, lalu coba lagi.

Hubungkan dahulu drive eksternal. Jika berkas sebelumnya tidak tersedia, aplikasi tidak otomatis beralih ke basis data lain.

Jika hanya ada berkas jurnal atau cadangan lama, simpan berkas asli dan periksa drive serta lokasi basis data. Saat memperbarui skema, aplikasi menyimpan tabel inventaris yang sudah tidak digunakan dan sebagian kolom lama dalam tabel riwayat berawalan `__Extended_` pada transaksi yang sama. Jangan memublikasikan basis data, jurnal, atau cadangan.

[Panduan cepat](/id/quick-start) · [Menghapus Snap Hutao Extended](/id/advanced/uninstall)
