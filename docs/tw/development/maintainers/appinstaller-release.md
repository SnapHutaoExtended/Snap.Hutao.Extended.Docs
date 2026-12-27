---
title: "發佈管道與應用程式更新"
description: "胡桃延續版透過 R2 提供正式安裝套件，GitHub Releases 另提供備用下載。"
order: 2
---

# 發佈管道與應用程式更新

胡桃延續版透過 R2 提供正式安裝套件，[GitHub Releases](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Static/releases/latest) 另提供備用下載。

## 安裝產物

Windows 會依套件識別名稱、發行者、簽章及版本判斷能否升級。請核對正式管道的套件名稱與發行者。

- `Identity Name="Snap.Hutao.Extended"`
- `Publisher="CN=SnapHutaoExtended, OU=SnapHutaoExtended Windows, O=Dakang233"`
- [App Installer](https://static-hutao.dakang233.com/_assets/Snap.Hutao.Extended.appinstaller)
- `Snap.Hutao.Extended_<version>_x64.msix`
- `Snap.Hutao.Extended.Deployment_<version>_x64.exe`

## 發佈工作流程

先發佈並驗證附有版本號的已簽署檔案與相依套件，再更新安裝描述檔與版本清單。請勿以 CI 暫存產物覆寫已發佈的檔案。請在隔離環境驗證全新安裝、升級與原有資料庫的保留狀況。


## 原始碼

- [`publish.cake`](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/blob/main/publish.cake)
- [Snap.Hutao.Extended.Deployment](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Deployment)

## 原始設計及驗證記錄

- [`appinstaller-release.md`](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/blob/62fd33d7128a591ffdc45f403b630a6badc4184d/docs/appinstaller-release.md)

## 另請參閱

- [維護者指南](./index.md)
