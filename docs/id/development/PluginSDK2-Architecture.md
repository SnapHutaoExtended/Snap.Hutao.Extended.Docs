---
title: "Arsitektur plugin"
description: "SDK 2.0 menggunakan Windows Runtime (WinRT) sebagai antarmuka biner aplikasi (ABI) antara host dan plugin. Plugin C# Native AOT dan C++/WinRT berbagi kontrak dan format paket."
order: 11
---

# Arsitektur plugin

SDK 2.0 menggunakan Windows Runtime (WinRT) sebagai antarmuka biner aplikasi (ABI) antara host dan plugin. Plugin C# Native AOT dan C++/WinRT berbagi kontrak dan format paket.

## Gambaran umum

MIDL mengompilasi `HutaoPlugin.idl` menjadi `Contracts.winmd`; CsWinRT Authoring menghasilkan `Services.winmd`. WinMD mendeskripsikan antarmuka, parameter, dan tipe. CsWinRT menghasilkan proyeksi C#, C++/WinRT menghasilkan header atau modul. Native AOT mengompilasi C# menjadi DLL native. Host memuat DLL dengan `LoadLibraryExW` dan memanggil `HutaoPluginCreate` untuk memperoleh `IHutaoPlugin`.
```text
HutaoPlugin.idl → MIDL → Contracts.winmd
C# Authoring → Services.winmd
         ↓
CsWinRT / C++/WinRT → native DLL → PluginPack → .hutao
         ↓
Host → HutaoPluginCreate → IHutaoPlugin → IPluginContext
```

## Siklus hidup

| Anggota | Deskripsi |
| --- | --- |
| `OnLoad(context)` | Menerima konteks, mendaftarkan default dan kontribusi awal. |
| `OnInstall()` | Berjalan saat instalasi pertama hash paket; inisialisasi data secara idempoten. |
| `OnEnable()` | Mendaftarkan tampilan, navigasi, dan perintah; kontribusi terlihat setelah berhasil. |
| `OnDisable()` | Mencabut kontribusi, melepas event, membatalkan pekerjaan, dan melepas objek sesi. |
| `OnUninstall()` | Berjalan setelah OnDisable saat mencopot instans aktif; data pengguna dipertahankan secara default. |

Host memanggil metode siklus hidup pada single-threaded apartment (STA) UI. Setelah OnLoad berhasil, OnInstall dapat berjalan, disusul OnEnable. Penonaktifan mencabut kontribusi; DLL tetap dipetakan hingga proses keluar. Penghapusan paket nonaktif menghapus berkas. Saat navigasi, host memanggil factory tampilan dan OnClosing sebelum melepas pohon kontrol.

## Pustaka ekstensi game dan batas pemuatan

Plugin itu sendiri adalah DLL native yang berjalan di dalam proses Snap.Hutao.Extended; host secara langsung memanggil `HutaoPluginCreate` dan metode siklus hidupnya. `IPluginContext` ditujukan untuk fungsi dan UI di dalam proses host; ekstensi native dalam game dikirim secara terpisah melalui daftar `gameLibraries` dalam manifes dan tidak dimuat langsung ke dalam game oleh `OnEnable`.

Pustaka ekstensi game yang perlu berjalan di dalam proses game ditempatkan di tingkat teratas paket pada `inject/*.dll` dengan jumlah 1–16 berkas, dan manifes harus mendeklarasikan kemampuan `game-libraries` sekaligus daftar `gameLibraries`. Jalurnya harus unik dan dinyatakan secara eksplisit; validasi pengemasan dan pemasangan memeriksa bahwa berkas-berkas tersebut tercantum dalam manifes, berupa DLL native x64, dan hash-nya cocok. Saat runtime, host tidak memindai direktori untuk menambahkan berkas yang tidak dideklarasikan.

Host hanya menyediakan pustaka tambahan yang dideklarasikan dalam sesi plugin yang telah disetujui, diaktifkan, dan aktif. Pemuatan aktual hanya terjadi setelah pengguna meluncurkan game melalui Snap Hutao, mengaktifkan injeksi biasa lokal, dan memperoleh otorisasi server secara waktu nyata: host terlebih dahulu memverifikasi lisensi (lease) injeksi, mengunduh dan memverifikasi artefak, memuat Island yang ditandatangani Authenticode, lalu memuat pustaka ekstensi game ini sebelum melanjutkan thread utama game. Saat peluncuran biasa, offline, belum masuk, kebijakan server tidak mengizinkan akun atau perangkat saat ini, versi game tidak memiliki artefak yang sesuai, protokol kedaluwarsa, otorisasi dicabut, atau verifikasi artefak gagal, game berjalan seperti biasa dan pustaka tambahan tidak dimuat.

PrototypeHost hanya memverifikasi ABI, halaman, dan siklus hidup di dalam proses host, tidak menjalankan injeksi game biasa, dan tidak memuat `gameLibraries`. Plugin yang membawa pustaka ekstensi game perlu diverifikasi di host resmi yang memenuhi syarat otorisasi di atas.

## Keterangan

Ambil `CaptureDispatcher()` (C++: `context.Dispatcher()`) di thread UI sebelum memulai pekerjaan latar belakang. Proses data biasa di worker dan jalankan callback UI dengan `InvokeAsync`. Untuk event asinkron WinUI C#, panggil `RunOnUiAsync` dari thread UI guna memasang synchronization context plugin. Host dan plugin Native AOT memiliki runtime terkelola serta synchronization context terpisah.

Plugin menjalankan kode native dengan hak proses host. Deklarasi kapabilitas mengotorisasi layanan SDK; digest memverifikasi integritas. Instal paket dari penerbit tepercaya. Baca sumber daya dari `PackageDirectory` dan simpan data persisten di `DataDirectory`.

## Kode sumber

- [`contracts/HutaoPlugin.idl`](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/blob/main/src/Snap.Hutao.Extended.Plugin.SDK/contracts/HutaoPlugin.idl)
- [`libraries/Snap.Hutao.Extended.Plugin.SDK/HutaoPlugin.cs`](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/blob/main/src/Snap.Hutao.Extended.Plugin.SDK/libraries/Snap.Hutao.Extended.Plugin.SDK/HutaoPlugin.cs)

## Lihat juga

- [Referensi API](./PluginSDK2-API.md)
- [Format paket plugin](./PluginSDK2-Packages.md)
- [Mendefinisikan layanan host](./PluginSDK2-Authoring.md)
