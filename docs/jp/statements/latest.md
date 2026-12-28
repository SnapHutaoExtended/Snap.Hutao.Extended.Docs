---
description: "このホットフィックスは通常注入を有効にした後のゲーム起動失敗を修正し、注入機能の元の説明を復元します。"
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

# 2.1.11.1 Release

このホットフィックスは**通常注入を有効にした後のゲーム起動失敗**を修正し、注入機能の元の説明を復元します。

## 🔨 問題修正

- **【🔨修正】** Native AOT クライアントが注入プラグインの Authenticode 署名を検証する際のマーシャリング例外を修正し、ゲームプロセスが起動するようになりました。
- **【🔨修正】** 注入機能の説明を元の文言に復元しました。サーバー認可、ダウンロード検証、署名確認、定期クリーンアップは変更ありません。

## ご利用上の注意

2.1.11.0 から直接更新できます。`Userdata.db` を移行する必要はありません。通常注入にはログイン済みの胡桃クラウドアカウントと有効なサーバー認可が必要です。Embedded Yae は独立しています。

[変更履歴の全文](/jp/statements/update-log)

[アカウントとデータベースの引き継ぎ](/jp/advanced/msix-migration)

[インストールガイド](/jp/quick-start) · [問題を報告](/jp/statements/bug-report)

[简体中文](/zh/statements/latest) · [繁體中文](/tw/statements/latest) · [English](/en/statements/latest) · [日本語](/jp/statements/latest) · [Bahasa Indonesia](/id/statements/latest) · [Русский](/ru/statements/latest)