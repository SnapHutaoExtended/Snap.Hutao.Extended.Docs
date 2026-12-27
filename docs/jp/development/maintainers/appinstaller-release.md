---
title: "リリース チャネルとアプリ更新"
description: "Snap Hutao Extended の正式版は R2 で配布しています。GitHub Releases からもダウンロードできます。"
order: 2
---

# リリース チャネルとアプリ更新

Snap Hutao Extended の正式版は R2 で配布しています。[GitHub Releases](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Static/releases/latest) からもダウンロードできます。

## インストール成果物

Windows は更新時にパッケージ ID、発行元、署名、バージョンを確認します。正式版では以下の値を確認してください。

- `Identity Name="Snap.Hutao.Extended"`
- `Publisher="CN=SnapHutaoExtended, OU=SnapHutaoExtended Windows, O=Dakang233"`
- [App Installer](https://static-hutao.dakang233.com/_assets/Snap.Hutao.Extended.appinstaller)
- `Snap.Hutao.Extended_<version>_x64.msix`
- `Snap.Hutao.Extended.Deployment_<version>_x64.exe`

## 発行ワークフロー

バージョン番号が付いた署名済みファイルと依存パッケージを公開して検証した後、インストーラーの記述ファイルとバージョン一覧を更新します。CI の一時ファイルは公開済みのファイルと分けてください。隔離環境で新規インストール、更新、既存データベースの保持を確認します。


## ソース コード

- [`publish.cake`](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/blob/main/publish.cake)
- [Snap.Hutao.Extended.Deployment](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Deployment)

## 元の設計と検証記録

- [`appinstaller-release.md`](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/blob/62fd33d7128a591ffdc45f403b630a6badc4184d/docs/appinstaller-release.md)

## 関連項目

- [メンテナー ガイド](./index.md)
