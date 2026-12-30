---
title: "Memecahkan masalah plugin"
description: "Diagnosis masalah build, pemuatan, threading, dan sumber daya. Mulai dari kesalahan spesifik pertama dan jalankan ulang pengujian setelah perbaikan."
order: 19
---

# Memecahkan masalah plugin

Diagnosis masalah build, pemuatan, threading, dan sumber daya. Mulai dari kesalahan spesifik pertama dan jalankan ulang pengujian setelah perbaikan.

## Gambaran umum

### MSB3073 / MIDL

Periksa kesalahan Exec pertama, Windows SDK, cl.exe, WinMD yang dipulihkan, dan project.assets.json.

### NU1507

Konfigurasikan packageSourceMapping untuk sumber paket aktual.

### CsWinRT1028 / 1034

Gunakan partial pada tipe implementasi ABI dan DynamicWindowsRuntimeCast untuk cast WinRT dinamis.

### C3779

Sertakan atau impor proyeksi yang mendefinisikan anggota, misalnya ButtonBase di Controls.Primitives.

### 0x8001010E / RPC_E_WRONG_THREAD

Ambil `CaptureDispatcher()` (C++: `context.Dispatcher()`) di thread UI sebelum memulai pekerjaan latar belakang. Proses data biasa di worker dan jalankan callback UI dengan `InvokeAsync`. Untuk event asinkron WinUI C#, panggil `RunOnUiAsync` dari thread UI guna memasang synchronization context plugin. Host dan plugin Native AOT memiliki runtime terkelola serta synchronization context terpisah.

### DLL load / export

Gunakan publish C# Native AOT atau build C++ x64; cek PE native, ekspor HutaoPluginCreate, dan DLL dependensi.

### XAML / PRI

Periksa nama dasar DLL/PRI, nama metadataProvider, URI komponen, dan XBF EmbeddedData.

### Binding

Di C# AOT, `{Binding}` menggunakan ICustomPropertyProvider hasil generator untuk mengakses properti ViewModel. Deklarasikan ViewModel partial, tambahkan `[WinRT.GeneratedBindableCustomProperty]`, implementasikan INotifyPropertyChanged. x:Bind menghasilkan kode saat kompilasi. Gunakan PackageDirectory untuk path absolut aset dan URI komponen untuk sumber daya terkompilasi.

### Pustaka ekstensi game tidak dimuat

Pertama, pastikan paket merupakan plugin native SDK 2 yang telah disetujui dan diaktifkan, manifes memuat kemampuan `game-libraries` sekaligus `gameLibraries`, dan setiap berkas pustaka berada tepat di bawah `inject/` tingkat teratas paket dengan jalur yang unik. Selanjutnya periksa rantai peluncuran: game harus diluncurkan melalui Snap Hutao yang memenuhi persyaratan versi, sakelar utama injeksi biasa lokal harus aktif, akun Hu Tao Cloud harus telah terdaftar dan masuk, kebijakan server harus mengizinkan secara global atau perangkat saat ini harus sudah diberi izin, serta harus tersedia artefak yang cocok untuk versi game saat ini dan protokolnya masih berlaku. Saat offline, server tidak dapat dijangkau, perangkat tidak diizinkan, otorisasi dicabut, atau verifikasi lisensi (lease), hash artefak, dan Authenticode gagal, host akan beralih ke peluncuran biasa dan pustaka tambahan tidak masuk ke game. PrototypeHost tidak menjalankan rantai ini, jadi periksa log host dan status plugin di host resmi.

Host hanya memuat pustaka yang dideklarasikan secara eksplisit dalam manifes dan hash-nya cocok; host tidak akan otomatis menginjeksi DLL hanya karena berkas tersebut ada di direktori `inject/`. Periksa apakah berkas di dalam paket keliru ditempatkan di subdirektori, jumlah entrinya melebihi 16, atau berkasnya berupa assembly terkelola.

### Konflik DLL dependensi privat

DLL `*.dll` di tingkat teratas pada direktori yang sama dengan entri pengelola ikut dicadangkan sebagai dependensi privat plugin dan hash-nya ikut diperiksa. Jika DLL bernama sama sudah berada di memori karena plugin lain, atau proses sudah memuat modul bernama sama dengan jalur dan/atau hash yang berbeda, host akan melaporkan konflik; ganti nama dependensi native privat tersebut agar tidak bentrok, sesuaikan tabel impornya, lalu kemas ulang. Jangan menyalin DLL sistem atau komponen Windows App SDK yang sudah tersedia di host ke dalam paket.

## Contoh


```powershell
dotnet publish .\samples\CSharpAot\TestPlugin.Aot.csproj -c Release -p:Platform=x64 -p:PublishProfile=NativeAot -tl:off -v:normal
```


## Kode sumber

- [`build`](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/tree/main/src/Snap.Hutao.Extended.Plugin.SDK/build)
- [`samples/CppCompiled`](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/tree/main/src/Snap.Hutao.Extended.Plugin.SDK/samples/CppCompiled)

## Lihat juga

- [Referensi API](./PluginSDK2-API.md)
- [Mengembangkan halaman XAML](./PluginSDK2-Xaml.md)
- [Membangun dan menguji plugin](./PluginSDK2-Testing.md)
