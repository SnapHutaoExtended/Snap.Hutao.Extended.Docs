---
description: "今回の更新では、プロジェクトとプラグイン開発ツールの命名規則を統一し、C# プラグインテンプレートの初回ビルドで発生する問題を修正しました。"
comment: false
externalLinkIcon: false
index: false
sidebar: false
navbar: false
footer: false
copyright: false
editLink: false
breadcrumbExclude: true
breadcrumb: false
lastUpdated: false
contributors: false
backToTop: false
pageInfo: false
---

# 2.1.9.0 Release

今回の更新では、**プロジェクトとプラグイン開発ツールの命名規則**を統一し、C# プラグインテンプレートの初回ビルドで発生する問題を修正しました。

## ✨ 改善

- **【✨改善】** クライアント、インストーラー、プラグイン開発ツールのプロジェクト名を `Snap.Hutao.Extended` で始まる形式に統一しました。開発ドキュメントのパス、ビルドコマンド、[プラグインの作成例](/jp/development/PluginSDK2-GettingStarted)も更新しました。
- **【✨改善】** プラグイン SDK のパッケージ名を `Snap.Hutao.Extended.Plugin.SDK` に変更しました。ホストの WinRT サービスとコントラクトの識別子は従来どおりです。

## 🔨 修正

- **【🔨修正】** C# テンプレートから作成したプラグインを初めて単独でビルドした際に、`Plugin_XamlTypeInfo` が見つからず失敗することがある問題を修正しました。

## 利用時の注意

2.1.8.0 からはアプリ内で更新を確認してください。アンインストールや `Userdata.db` の手動移行は不要です。以前のバージョンで使用していた「育成計画」へのリンクも引き続き利用できます。

[変更履歴の全文](/jp/statements/update-log)

[アカウントとデータベースの引き継ぎ](/jp/advanced/msix-migration)

[インストールガイド](/jp/quick-start) · [問題を報告](/jp/statements/bug-report)

[简体中文](/zh/statements/latest) · [繁體中文](/tw/statements/latest) · [English](/en/statements/latest) · [日本語](/jp/statements/latest) · [Bahasa Indonesia](/id/statements/latest) · [Русский](/ru/statements/latest)
