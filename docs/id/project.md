---
headerDepth: 2
category: [Announcement, Project, Features]
comment: false
icon: iconfont icon-workingDirectory
order: 6
description: Snap Hutao Unofficial Extended (HutaoUE) menggabungkan peluncur gim, riwayat Permohonan, pencapaian, dan catatan waktu nyata. Dikelola secara independen oleh SnapHutaoExtended.
banner: https://img.alicdn.com/imgextra/i1/1797064093/O1CN01mpzxPR1g6e22IjFMh_!!1797064093.png
---

# Deskripsi Proyek

**Snap Hutao Unofficial Extended (HutaoUE)** adalah edisi yang dikelola secara independen oleh SnapHutaoExtended. Edisi ini berbasis Snap Hutao dan Snap Hutao Remastered dan tidak berafiliasi dengan kedua tim tersebut. Cari **Snap Hutao Extended** di menu Mulai, bilah judul, dan penginstal.

[Simpan akun dan basis data](/id/advanced/msix-migration)

## Masalah Desktop Genshin Impact yang Diselesaikan oleh Snap Hutao Extended

| Fitur | Seluler | Desktop | Solusi Snap Hutao |
| :---: | :---: | :---: | :---: |
| **Buka Kunci Frame Rate** | iOS/iPadOS mendukung 120 FPS | Terbatas 60 FPS | [Peluncur Lanjutan - Modul Injeksi](features/game-launcher.md#game-frame-rate-settings) |
| **Ganti Akun Game** | Akun yang login tersimpan | Akun tidak tersimpan setelah logout | [Peluncur Lanjutan - Ganti Akun](features/game-launcher.md#account-saving) |
| **Ganti Server** | T/A | T/A | [Peluncur Lanjutan - Ganti Server](features/game-launcher.md) |
| **Ekspor Riwayat Gacha** | T/A | T/A | [Ekspor Riwayat Gacha](features/wish-export.md) |
| **Check-in Harian** | Klien MiYouShe | Web check-in hanya untuk pengguna global | [Panel Akun - Check-in](features/mhy-account-switch.md) |
| **Catatan Real-time** | Klien MiYouShe | T/A | [Catatan Real-time](features/real-time-notes.md) |
| **Notifikasi Ekspedisi** | Melalui notifikasi game seluler | T/A | [Notifikasi Push Catatan Real-time](features/real-time-notes.md) |
| **Melihat Data Spiral Abyss** | Klien MiYouShe | Hanya web untuk pengguna global | [Spiral Abyss](features/hutao-API.md) |
| **Rencana Pengembangan** | Klien MiYouShe | Hanya web untuk pengguna global | [Rencana Pengembangan](features/develop-plan.md#development-plan) |
| **Status Discord** | T/A | Tersedia di klien global | [Peluncur Lanjutan - Aktivitas Discord](features/game-launcher.md#advanced-launcher) |

## Sumber Daya Proyek

- [Repositori GitHub](https://github.com/DGP-Studio/Snap.Hutao)
- [Lokalisasi Crowdin](https://translate.snaphutaorp.org/)
- [Komunitas Pengguna Snap Hutao](community.md)

## Daftar Fitur Lengkap

- [Pengumuman Dalam Game dan Hitung Mundur Acara](features/dashboard.md)
- [Dukungan Login Multi-Akun MiHoYo BBS](features/mhy-account-switch.md)
  - Mendukung login ke MiYouShe dan HoYoLAB melalui web dan Cookie.
  - Dukungan untuk hadiah check-in
- [Peluncur Lanjutan](features/game-launcher.md)
  - Ganti Server
  - Ganti Akun Game
  - Frame Rate Game Kustom
  - Unduh Patch Game
  - Parameter Peluncuran Game Kustom
- [Manajemen Riwayat Gacha](features/wish-export.md)
  - Pembaruan data sekali klik dari data game
  - Impor/Ekspor file data Gacha UIGF
  - Pengatur Waktu Acara Gacha
  - Pencarian Riwayat Acara Gacha
  - Statistik Data Gacha Global
- [Manajemen Pencapaian](features/achievements.md)
  - Segarkan data dari data game
  - Impor/Ekspor file data UIAF
- [Catatan Real-Time](features/real-time-notes.md)
  - Dukungan untuk catatan real-time multi-akun
  - Interval penyegaran yang dapat disesuaikan
  - Notifikasi push asli Windows
- [Karakter Saya](features/character-data.md)
  - Mendukung sinkronisasi data dari berbagai sumber
  - Ekspor data karakter ke clipboard
- [Spiral Abyss/Teater Imaginarium](features/hutao-API.md)
  - Detail monster setiap fase dan Berkah Bulan Abyssal
  - Sinkronisasi data pertempuran detail dari Spiral Abyss saat ini
  - Database Abyss Snap Hutao
    - Tingkat Penggunaan Karakter
    - Tingkat Kemunculan Karakter
    - Statistik Kemunculan Tim
    - Tingkat Kepemilikan Karakter
- [Rencana Pengembangan](features/develop-plan.md)
  - Mendukung pembuatan rencana pengembangan karakter dan senjata dari data real-time dan data WIKI
  - Mendukung berbagai rencana
- Data WIKI
  - [Data Karakter](features/character-wiki.md)
  - [Data Senjata](features/weapon-wiki.md)
  - [Data Monster](features/monster-wiki.md)
- [Sistem Akun Snap Hutao](features/hutao-settings.md#snap-hutao-account)
  - Cadangan data Gacha
  - Prediksi statistik Gacha