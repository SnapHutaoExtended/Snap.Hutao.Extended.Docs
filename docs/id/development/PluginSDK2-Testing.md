---
title: "Membangun dan menguji plugin"
description: "Gunakan PrototypeHost untuk memverifikasi ABI, halaman, dan siklus hidup, lalu uji layanan nyata dan integrasi UI di Snap Hutao Extended."
order: 18
---

# Membangun dan menguji plugin

Gunakan PrototypeHost untuk memverifikasi ABI, halaman, dan siklus hidup, lalu uji layanan nyata dan integrasi UI di Snap Hutao Extended.

## Langkah

Buka `Snap.Hutao.Extended.Plugin.SDK.slnx` di akar SDK, pilih Debug | x64 dan build solusi. Terbitkan Samples/TestPlugin.Aot memakai profil NativeAot, lalu jalankan pengemasan. Jadikan PrototypeHost proyek startup, tekan F5, pilih paket sampel dan Inspect and load.
```powershell
pwsh -File .\build\Pack-Samples.ps1 -Configuration Debug
```

Jalankan kasus berikut untuk CSharpAot, CppCore, dan CppCompiled. Terbitkan PrototypeHost dengan JitRelease dan NativeAot; uji build aplikasi .NET biasa dan Native AOT.

| Anggota | Deskripsi |
| --- | --- |
| Load / enable | Navigasi dan perintah muncul setelah konfirmasi; keberhasilan tercatat. |
| Views | Buka, tutup, buka ulang; langganan event dilepas bersama tampilan. |
| Settings | Baca, tulis, reset, amati perubahan, dan baca nilai persisten setelah restart. |
| Commands / ABI | Jalankan perintah, terima atau batalkan dialog, verifikasi notifikasi dan dispatch. |
| Disable / uninstall | Kontribusi hilang, kembali saat aktif ulang; penghapusan mempertahankan data. |
| Update / rollback | Stage versi lebih tinggi dengan ID sama, restart, terapkan, aktifkan; uji rollback dan digest. |
| Game path | PrototypeHost mengembalikan fixture; aplikasi mengembalikan path nyata atau string kosong. |
| Game libraries | PrototypeHost tidak memuat pustaka ekstensi game; verifikasi pemuatan pustaka yang dideklarasikan dan perilakunya di dalam game pada host resmi yang memenuhi syarat otorisasi injeksi biasa. |

### Batas PrototypeHost

PrototypeHost digunakan untuk memverifikasi secara cepat kontrak SDK 2, tampilan, dan siklus hidup di dalam proses host; host ini tidak menjalankan injeksi game biasa dan tidak memiliki rantai peluncuran maupun pemuatan `gameLibraries`. Plugin yang melibatkan pustaka ekstensi game perlu diverifikasi di Snap Hutao Extended resmi, dan otorisasi plugin, Island, serta pustaka tambahan dalam manifes harus seluruhnya lolos verifikasi.

PrototypeHost mengaktifkan paket uji dengan versi host `1.0.0`. Plugin resmi yang mendeklarasikan `minHostVersion` lebih tinggi akan ditolak oleh pemeriksaan versi host uji tersebut. Ini merupakan keterbatasan PrototypeHost, bukan alasan untuk menurunkan persyaratan kompatibilitas paket resmi. Saat membutuhkan layanan host secara lengkap, ujilah menggunakan aplikasi resmi dengan versi yang sesuai.

## Contoh


```powershell
dotnet build .\samples\CSharpAot\TestPlugin.Aot.csproj -c Release -p:Platform=x64 -p:PublishAot=false -p:SelfContained=false -o .\artifacts\managed-fixture
pwsh -File .\build\Test-Packaging.ps1 -ManagedDll .\artifacts\managed-fixture\TestPlugin.Aot.dll
```


## Kode sumber

- [`tests/PrototypeHost`](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/tree/main/src/Snap.Hutao.Extended.Plugin.SDK/tests/PrototypeHost)
- [`build`](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/tree/main/src/Snap.Hutao.Extended.Plugin.SDK/build)

## Lihat juga

- [Membuat plugin pertama](./PluginSDK2-GettingStarted.md)
- [Format paket plugin](./PluginSDK2-Packages.md)
- [Memecahkan masalah plugin](./PluginSDK2-EngineeringNotes.md)
