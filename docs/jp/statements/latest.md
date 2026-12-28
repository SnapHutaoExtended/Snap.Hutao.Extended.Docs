---
description: "今回の更新では、サーバーのリアルタイム認可を受ける通常ゲーム注入を復旧しました。既定では無効で、登録済みの胡桃クラウドアカウントでログインし、サーバーの許可を得た場合のみ利用できます。"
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

# 2.1.11.0 Release

今回の更新では、**サーバーのリアルタイム認可を受ける通常ゲーム注入**を復旧しました。既定では無効で、登録済みの胡桃クラウドアカウントでログインし、サーバーの許可を得た場合のみ利用できます。Embedded Yae は引き続き個別の同意で動作します。

## 🎉 新機能

- **【🎉新機能】** 通常ゲーム注入は既定で無効です。起動のたびにサーバーへリアルタイムで問い合わせ、グローバルまたは現在の端末で許可された場合のみ注入ファイルをダウンロードします。オフライン、未ログイン、未許可、サーバー到達不能時は通常どおりゲームを起動します。
- **【🎉新機能】** サーバーは全体無効・全体有効・指定端末の許可リストをサポートし、胡桃クラウドアカウントと端末に紐付けます。状態確認とダウンロードには有効な認証が必要で、変更は即時反映されます。
- **【🎉新機能】** クライアントは信頼された証明書の有効な Authenticode 署名を持つ注入プラグインのみを読み込み、サーバー成果物のハッシュと短期リースも検証します。注入関連ファイルは専用キャッシュに保存され、クライアント起動完了の10分後に自動削除されます。

## ご利用上の注意

2.1.10.0 からは更新確認で直接アップグレードでき、`Userdata.db` の移行は不要です。注入スイッチはサーバー認可が有効な間のみ操作でき、以前の設定でリアルタイム確認を迂回することはできません。通常起動と Embedded Yae は独立しています。

[変更履歴の全文](/jp/statements/update-log)

[アカウントとデータベースの引き継ぎ](/jp/advanced/msix-migration)

[インストールガイド](/jp/quick-start) · [問題を報告](/jp/statements/bug-report)

[简体中文](/zh/statements/latest) · [繁體中文](/tw/statements/latest) · [English](/en/statements/latest) · [日本語](/jp/statements/latest) · [Bahasa Indonesia](/id/statements/latest) · [Русский](/ru/statements/latest)