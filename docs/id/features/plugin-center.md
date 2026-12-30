---
headerDepth: 2
category: [Fitur, Tutorial]
order: 5
tag: [plugin, ekstensi, pusat plugin]
comment: false
description: Pusat Plugin Snap Hutao mendukung pemasangan dan pengelolaan plugin pihak ketiga untuk memperluas fungsi Snap Hutao melalui sistem plugin, termasuk pemasangan plugin, pengaktifan, penonaktifan, pengelolaan pengaturan, serta injeksi DLL dalam game.
---

# Pusat Plugin

Pusat Plugin adalah sistem plugin yang dapat diperluas dari Snap Hutao Extended. Sistem ini memungkinkan pengguna memasang dan mengelola plugin native SDK 2 untuk memperluas fungsi Snap Hutao secara fleksibel.
Saat aplikasi dimulai, plugin yang telah lolos konfirmasi kepercayaan dan berstatus aktif akan dijalankan secara otomatis; pengguna dapat mengelolanya secara terpusat di halaman Pusat Plugin.

## Memasang plugin

![Pusat Plugin](/images/202608/plugin-center.webp)

::: tip Format plugin
Berkas plugin Snap Hutao berekstensi `.hutao`; isinya sebenarnya arsip ZIP yang memuat `manifest.json` di direktori akar, entri native x64, sumber daya opsional, serta daftar SHA-256 berkas. Paket lama SDK 1.x tidak didukung oleh Pusat Plugin saat ini dan perlu dibangun ulang menggunakan templat SDK 2.
:::

1. Buka Snap Hutao, lalu buka halaman **Pusat Plugin** di bilah navigasi kiri.
2. Klik tombol **Pasang Plugin** di bilah alat.
3. Pilih berkas plugin `.hutao` di pemilih berkas.
4. Aplikasi akan memverifikasi manifes, digest berkas, dan entri native, lalu menampilkan ID plugin, versi, SHA-256, kemampuan yang diminta, serta daftar pustaka ekstensi game yang dideklarasikan. Setelah Anda mengonfirmasi kepercayaan, pemasangan selesai.
5. Setelah pemasangan berhasil, plugin akan muncul dalam daftar plugin; paket dengan ekstensi `.hutao` akan diaktifkan setelah konfirmasi kepercayaan.

## Mengelola plugin

Halaman Pusat Plugin menampilkan semua plugin terpasang dalam bentuk kartu. Setiap kartu memuat informasi berikut:

- **Ikon plugin**: Disediakan oleh ikon yang ditunjuk `iconPath` dalam manifes paket plugin; jika tidak ada ikon, ikon bawaan akan ditampilkan.
- **Nama dan deskripsi plugin**: Berasal dari bidang `name` dan `description` dalam manifes plugin.
- **Nomor versi**: Menampilkan versi plugin saat ini.
- **Informasi penulis**: Menampilkan daftar penulis plugin.
- **Penanda status**: Menampilkan status plugin saat ini, **diaktifkan** atau **dinonaktifkan**, dengan label berwarna.

### Mengaktifkan dan menonaktifkan plugin

- Klik tombol **Aktifkan** pada kartu plugin untuk mengaktifkan plugin; aplikasi akan memanggil metode siklus hidup `OnEnable()` milik plugin.
- Klik tombol **Nonaktifkan** untuk menonaktifkan plugin; aplikasi akan memanggil metode `OnDisable()` milik plugin serta melepaskan kontribusi, langganan, dan sumber daya sesi.
- Peralihan status aktif/nonaktif juga mengubah ekstensi berkas plugin (`.hutao` ↔ `.hutaodisabled`).
- Jangan mengubah ruang kerja plugin selama plugin aktif; saat plugin diaktifkan kembali setelah dinonaktifkan, host akan memverifikasi ulang hash paket yang telah disetujui.

### Menghapus plugin

1. Klik tombol **Copot Pasang** pada kartu plugin.
2. Pilih konfirmasi pada dialog yang muncul.
3. Aplikasi akan menonaktifkan plugin terlebih dahulu, lalu menghapus paket plugin; pengaturan plugin dan direktori privat `data/` dipertahankan secara bawaan.

### Tindakan lainnya

- **Segarkan**: Klik tombol segarkan di bilah alat untuk memindai ulang dan memuat direktori plugin.
- **Buka direktori plugin**: Klik tombol folder di bilah alat untuk membuka direktori penyimpanan plugin di File Explorer.

## Pengaturan plugin

Jika plugin menyediakan pengaturan yang dapat dikonfigurasi, klik tombol **Pengaturan** pada kartu plugin untuk membuka halaman pengaturan plugin tersebut.

Halaman pengaturan menampilkan kontrol masukan yang berbeda sesuai jenis nilai pengaturan:

- **Jenis string**: Menggunakan kotak teks (TextBox)
- **Jenis bilangan bulat**: Menggunakan kotak angka (NumberBox)
- **Jenis Boolean**: Menggunakan sakelar (ToggleSwitch)

Setiap item pengaturan menyediakan tombol **Simpan** dan **Kembalikan ke Bawaan** untuk memudahkan penyesuaian dan pemulihan pengaturan. Pengaturan SDK 2 mendukung bilangan bulat 32-bit, Boolean, dan string; nilai pecahan dapat ditulis sebagai string dan divalidasi di dalam plugin.

## Injeksi DLL dalam game

::: important Pustaka ekstensi game yang memerlukan otorisasi
DLL di dalam game merupakan pustaka ekstensi game yang dideklarasikan dalam manifes SDK 2 dan hanya dimuat setelah pengguna meluncurkan game melalui Snap Hutao, otorisasi server waktu nyata untuk injeksi game biasa berhasil, dan verifikasi artefak lulus. Memasang atau mengaktifkan plugin saja tidak akan menginjeksi DLL ke dalam game.
:::

Plugin itu sendiri adalah DLL native yang dimuat ke dalam proses Snap.Hutao.Extended. Jika plugin perlu memperluas fungsi di dalam proses game, plugin harus mendeklarasikan kemampuan `game-libraries` dalam manifes dan mencantumkan berkas native x64 yang didistribusikan bersama paket dalam `gameLibraries`. Setiap jalur harus berupa `inject/*.dll` yang unik di tingkat teratas, dengan jumlah 1–16 berkas; host hanya membaca berkas yang dideklarasikan secara eksplisit dari paket plugin yang telah disetujui, diaktifkan, dan aktif, tidak memindai direktori yang dapat berubah, dan berkas yang tidak dideklarasikan akan ditemukan saat validasi paket.

Injeksi game biasa nonaktif secara bawaan dan memerlukan akun Hu Tao Cloud yang telah terdaftar dan masuk. Setelah pengguna mengaktifkan sakelar utama injeksi di halaman peluncuran dan mendapatkan izin server, host mengunduh serta memverifikasi lisensi (lease) otorisasi injeksi, hash artefak, dan tanda tangan Authenticode secara waktu nyata, memuat Island yang bertanda tangan, lalu memuat pustaka ekstensi game yang dideklarasikan plugin aktif sebelum melanjutkan thread utama game. Kebijakan server dapat berupa penonaktifan global, izin global, atau izin khusus perangkat dalam daftar putih (whitelist). Saat offline, server tidak dapat dijangkau, pengguna belum masuk, perangkat belum diizinkan, versi game tidak memiliki artefak yang sesuai, protokol kedaluwarsa, otorisasi dicabut, atau verifikasi artefak gagal, host meluncurkan game secara normal tanpa memuat pustaka ekstensi tersebut.

Deklarasi plugin hanya menentukan konten yang disertakan dalam paket dan cakupan yang dapat dimuat; deklarasi ini tidak menyediakan antarmuka bagi plugin untuk memilih proses atau target mana pun secara bebas. Bidang kemampuan dan manifes dijelaskan dalam [Format paket plugin](../development/PluginSDK2-Packages.md), sedangkan urutan pemuatan lengkapnya dijelaskan dalam [Arsitektur plugin](../development/PluginSDK2-Architecture.md).

## Pengembangan plugin

::: tip Informasi pengembang
SDK 2 menggunakan kontrak Windows Runtime untuk memuat plugin native x64. C# menerbitkan DLL native melalui Native AOT, sedangkan C++ menggunakan C++/WinRT; entri mengekspor `HutaoPluginCreate` dan terhubung ke host melalui `HutaoPluginCreate → IHutaoPlugin → IPluginContext`. Templat pustaka kelas terkelola SDK 1.x yang lama dan atribut `[PluginMain]` sudah tidak berlaku lagi di Pusat Plugin saat ini.
:::

Ringkasan alur pengembangan:

1. Siapkan .NET 11, toolchain C++ Visual Studio 2026, dan SDK 2 yang telah diekstrak dengan mengikuti [Membuat plugin pertama](../development/PluginSDK2-GettingStarted.md), lalu pilih templat C# Native AOT atau C++.
2. Implementasikan siklus hidup `IHutaoPlugin`: daftarkan pengaturan dan kontribusi awal dalam `OnLoad`, daftarkan tampilan, navigasi, dan perintah serta mulai pekerjaan sesi dalam `OnEnable`, lalu cabut semuanya dalam `OnDisable`.
3. Tulis manifes `schemaVersion: 2`, isi entri native, ABI, `minHostVersion`, mode UI, kemampuan yang diperlukan, dan daftar berkas; lihat [Mengembangkan halaman XAML](../development/PluginSDK2-Xaml.md) untuk cara menulis tampilan dan thread.
4. Build menggunakan Native AOT Publish atau C++ Release x64, lalu gunakan `PluginPack pack` dan `verify` milik SDK 2 untuk menghasilkan dan memverifikasi `.hutao`.
5. Verifikasi ABI, halaman, pengaturan, dan siklus hidup di dalam proses host melalui PrototypeHost; untuk plugin yang membawa `gameLibraries`, perilaku di dalam game serta koeksistensinya dengan Island juga harus diverifikasi di host resmi yang telah diotorisasi.

Batasan lengkap, contoh, dan pemecahan masalah tersedia di [dokumentasi SDK 2](../development/PluginSDK2-GettingStarted.md).
