---
category: [Open Source, Development]
tag: ["Development", "GitHub"]
icon: iconfont icon-code
order: 3
description: Snap Hutao dikembangkan menggunakan C# dan .NET framework untuk klien desktop dan server. Kami sangat menghargai masukan dari komunitas open-source. Jika Anda ingin berkontribusi dengan kode, silakan lihat panduan di dokumen ini.
banner: https://opengraph.snapgenshin.cn/generate?url=https://hut.ao/en/development/contribute.html
---

# Berkontribusi dengan Kode

Snap Hutao dikembangkan menggunakan `C#` dan `.NET Framework` untuk klien desktop dan server. Kami sangat menghargai masukan dari komunitas open-source. Jika Anda ingin berkontribusi dengan kode, silakan baca panduan berikut.

Repositori kode sumber Snap Hutao Extended bersifat privat. Anda memerlukan akses GitHub untuk membuka tautan kode sumber, mengkloning repositori, atau mengirim perubahan.

Anda bisa menemukan semua [isu yang belum terselesaikan](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/issues) di GitHub.

## <HopeIcon icon="iconfont icon-visual-studio" size="1.5rem" color="rgb(193,142,241)" /> Menyiapkan Proyek Snap Hutao
Untuk detail kontribusi lebih lanjut, silakan lihat [CONTRIBUTING.md](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/blob/main/CONTRIBUTING.md) di GitHub.
Panduan ini tidak wajib; Anda dapat menyesuaikannya sesuai kebiasaan pribadi untuk situasi yang berbeda.
1.  Unduh dan instal [Visual Studio 2026](https://visualstudio.microsoft.com/downloads/)
    - Anda perlu menginstal komponen-komponen berikut:
      - `.NET desktop development`
      - `Desktop development with C++`
      - `Windows application development`
2.  Gunakan Git untuk melakukan clone repositori proyek: `git clone git@github.com:SnapHutaoExtended/Snap.Hutao.Extended.git`.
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

Periksa cabang dan commit yang digunakan untuk setiap build di [alur kerja Alpha](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/actions/workflows/alpha.yml). Build uji dan paket stabil mengikuti proses rilis yang berbeda. Untuk versi stabil, verifikasi penerbit dan sertifikat sesuai [panduan instalasi](../quick-start.md).
