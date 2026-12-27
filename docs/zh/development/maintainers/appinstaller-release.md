---
title: "发布渠道与应用更新"
description: "胡桃延续版的正式安装包由 R2 分发，GitHub Releases 提供备用下载。"
order: 2
---

# 发布渠道与应用更新

胡桃延续版的正式安装包由 R2 分发，[GitHub Releases](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Static/releases/latest) 提供备用下载。

## 安装产物

Windows 通过包身份、发布者、签名和版本判断是否可以升级。请核对正式渠道的包名和发布者。

- `Identity Name="Snap.Hutao.Extended"`
- `Publisher="CN=SnapHutaoExtended, OU=SnapHutaoExtended Windows, O=Dakang233"`
- [App Installer](https://static-hutao.dakang233.com/_assets/Snap.Hutao.Extended.appinstaller)
- `Snap.Hutao.Extended_<version>_x64.msix`
- `Snap.Hutao.Extended.Deployment_<version>_x64.exe`

## 发布工作流

先发布并验证带版本号的已签名文件和依赖，再更新安装描述文件和版本清单。不要用 CI 暂存产物覆盖已发布的文件。使用隔离环境验证全新安装、升级和原有数据库保留。


## 源代码

- [`publish.cake`](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/blob/main/publish.cake)
- [Snap.Hutao.Extended.Deployment](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Deployment)

## 原始设计及验证记录

- [`appinstaller-release.md`](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/blob/62fd33d7128a591ffdc45f403b630a6badc4184d/docs/appinstaller-release.md)

## 另请参阅

- [维护者指南](./index.md)
