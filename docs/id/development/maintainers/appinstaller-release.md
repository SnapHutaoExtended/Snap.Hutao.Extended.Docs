---
title: "Kanal rilis dan pembaruan aplikasi"
description: "Paket stabil Snap Hutao Extended tersedia melalui R2 dengan unduhan cadangan di GitHub Releases."
order: 2
---

# Kanal rilis dan pembaruan aplikasi

Paket stabil Snap Hutao Extended tersedia melalui R2 dengan unduhan cadangan di [GitHub Releases](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Static/releases/latest).

## Artefak instalasi

Windows memeriksa identitas paket, penerbit, tanda tangan, dan versi saat memperbarui aplikasi. Periksa nilai berikut untuk rilis stabil.

- `Identity Name="Snap.Hutao.Extended"`
- `Publisher="CN=SnapHutaoExtended, OU=SnapHutaoExtended Windows, O=Dakang233"`
- [App Installer](https://static-hutao.dakang233.com/_assets/Snap.Hutao.Extended.appinstaller)
- `Snap.Hutao.Extended_<version>_x64.msix`
- `Snap.Hutao.Extended.Deployment_<version>_x64.exe`

## Alur penerbitan

Terbitkan dan verifikasi berkas bertanda tangan dengan nomor versi beserta dependensinya sebelum memperbarui deskriptor penginstal dan daftar versi. Pisahkan hasil sementara CI dari berkas yang sudah diterbitkan. Uji instalasi baru, pembaruan, dan penyimpanan basis data di lingkungan terisolasi.


## Kode sumber

- [`publish.cake`](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/blob/main/publish.cake)
- [Snap.Hutao.Extended.Deployment](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Deployment)

## Desain awal dan catatan validasi

- [`appinstaller-release.md`](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/blob/62fd33d7128a591ffdc45f403b630a6badc4184d/docs/appinstaller-release.md)

## Lihat juga

- [Panduan pengelola](./index.md)
