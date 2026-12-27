---
title: "Membangun dan memverifikasi klien"
order: 1
comment: false
---

# Membangun dan memverifikasi klien

Pasang .NET 11 SDK, Windows SDK, dan alat pengembangan desktop C++ Visual Studio di Windows x64. Jalankan perintah berikut dari direktori utama [repositori klien](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended).

Buka [solusi utama](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/blob/main/src/Snap.Hutao.Extended/Snap.Hutao.Extended.slnx) di Visual Studio. Proyek klien dan basis data memakai [generator kode sumber](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/tree/main/src/Snap.Hutao.Extended.SourceGeneration) yang sama. Nama proyek dan namespace terkelola memakai awalan `Snap.Hutao.Extended`. Pengenal basis data lama, nama DLL native, kontrak WinRT plugin, dan nama layanan tetap kompatibel.

## Kompilasi dan pengujian

```powershell
dotnet tool restore
dotnet cake --publishAot=false
dotnet test src/Snap.Hutao.Extended/Snap.Hutao.Extended.Test -c Release
dotnet run --project src/Snap.Hutao.Extended/Snap.Hutao.Extended.Database.Schema -c Release -p:SkipDatabaseGeneration=true -- . --verify
```

Cake melewati penandatanganan rilis saat dijalankan secara lokal. Untuk versi resmi bertanda tangan, gunakan kanal pada [panduan instalasi](/id/quick-start).

## Pemeriksaan sebelum pengemasan

Atur `$publishDir` ke direktori hasil publikasi. Perintah berikut memeriksa sumber daya dan runtime ReadyToRun. Untuk Native AOT, ganti `R2R` dengan `NativeAOT`.

```powershell
./scripts/Test-PackageRuntime.ps1 -PublishDirectory $publishDir -RuntimeKind R2R
```

Pasang Pillow sebelum membuat ulang ikon. Skrip menambahkan label EXTENDED ke gambar asli tanpa tulisan. Gunakan `--font` untuk memilih fon.

```powershell
python scripts/Export-ExtendedIcons.py
```

## Aset lokal untuk proses debug

Gunakan server cermin tepercaya di komputer sendiri atau LAN untuk menyediakan paket, metadata, arsip ZIP awal, dan gambar yang sudah diverifikasi pada jalur aslinya. Sebelum membuka versi Debug, atur `HUTAO_DEV_ASSET_ORIGIN` ke alamat HTTP atau HTTPS dengan IPv4 loopback atau privat. Port bersifat opsional. Jangan sertakan kredensial, subdirektori, kueri, atau fragmen.

Server harus langsung melayani permintaan `GET` dan `HEAD` untuk aset publik tanpa pengalihan. Versi Release tetap menggunakan R2 dan GitHub tanpa fitur cermin lokal.

[Repositori kode sumber](/id/development/repositories) · [Pemasang](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Deployment) · [Teknologi dan ucapan terima kasih](/id/development/credits) · [Instalasi dan pembaruan](/id/quick-start)
