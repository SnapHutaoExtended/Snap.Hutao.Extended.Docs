---
category: [Open Source, Development]
tag: ["Development", "GitHub"]
icon: iconfont icon-code
order: 3
description: "Kontribusi kode dan dokumentasi untuk Snap Hutao Extended."
---

# Berkontribusi dengan Kode

Pilih proyek di [Repositori kode sumber](/id/development/repositories) lalu periksa isu yang sudah ada. Buat cabang dari `main`, uji perubahan Anda, lalu ajukan pull request ke repositori yang sama.

[Kode sumber klien](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended) · [Membangun dan memverifikasi klien](/id/development/build) · [Teknologi dan ucapan terima kasih](/id/development/credits)

## <HopeIcon icon="iconfont icon-visual-studio" size="1.5rem" color="rgb(193,142,241)" /> Menyiapkan Proyek Snap Hutao
Untuk detail kontribusi lebih lanjut, silakan lihat [CONTRIBUTING.md](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/blob/main/CONTRIBUTING.md) di GitHub.
Panduan ini tidak wajib; Anda dapat menyesuaikannya sesuai kebiasaan pribadi untuk situasi yang berbeda.
1.  Unduh dan instal [Visual Studio 2026](https://visualstudio.microsoft.com/downloads/)
    - Anda perlu menginstal komponen-komponen berikut:
      - `.NET desktop development`
      - `Desktop development with C++`
      - `Windows application development`
2.  Gunakan Git untuk melakukan clone repositori proyek: `git clone https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.git`.
3. Anda dapat membuat cabang pengembangan dari `main`.
4.  Buka *solution* proyek dengan Visual Studio menggunakan file `src/Snap.Hutao.Extended/Snap.Hutao.Extended.slnx` yang sesuai, dan Anda siap untuk mulai mengembangkan.

## <HopeIcon icon="iconfont icon-debug" size="1.5rem" color="rgb(73,156,84)" /> Mengaktifkan Debug

1. Unduh dan instal [Sysinternals Suite](https://www.microsoft.com/store/productid/9P7KNL5RWT25) dari Microsoft Store atau unduh dari [situs web Microsoft](https://learn.microsoft.com/en-us/sysinternals/downloads/sysinternals-suite).
2. Cari dan jalankan program `DebugView`.
3. Jalankan program utama Snap Hutao.
4. Amati informasi debug yang dikeluarkan oleh `DebugView`.

## <HopeIcon icon="iconfont icon-pull-request" size="1.5rem" color="rgb(130,80,223)"/> Memulai Pull Request

- Konfirmasikan cabang tujuan dengan pengelola sebelum membuka pull request.
- Jika kode Anda terkait dengan isu yang sudah ada, silakan gunakan [kata kunci](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/using-keywords-in-issues-and-pull-requests) untuk menautkan PR Anda ke isu yang relevan. Ini akan otomatis menutup isu tersebut saat PR di-merge ke branch `main`.

## <HopeIcon icon="iconfont icon-build-package" size="1.5rem" color="rgb(254,189,105)" /> Menguji Paket Biner

[Membangun dan memverifikasi klien](/id/development/build) · [Instalasi dan pembaruan](/id/quick-start)
