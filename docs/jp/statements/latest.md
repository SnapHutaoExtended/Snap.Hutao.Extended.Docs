---
description: "今回の更新では Yae によるアチーブメントとバッグの同期を改善し、装備中のキャラクターの情報が失われる問題を修正しました。アプリとインストーラーの表示名は Snap Hutao Extended になりました。"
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

# 2.1.8.0 Release

今回の更新では **Yae によるアチーブメントとバッグの同期**を改善し、装備中のキャラクターの情報が失われる問題を修正しました。アプリとインストーラーの表示名は Snap Hutao Extended になりました。

## 🎉 新機能

- **【🎉新機能】** インストーラーが簡体字中国語、繁体字中国語、英語に対応し、Windows の優先表示言語を参照するようになりました。
- **【🎉新機能】** バッグの同期でアイテムのみを取得できた場合、装備中のキャラクターの情報を取得できなかったことを通知します。

## ✨ 改善

- **【✨改善】** スタートメニュー、ウィンドウ、インストーラーの名前を Snap Hutao Extended に統一しました。設定には正式名称 Snap Hutao Unofficial Extended (HutaoUE) が表示されます。
- **【✨改善】** Yae.Lib を 5.6.1 に更新し、異なるゲームバージョンでの同期の互換性を改善しました。

## 🔨 修正

- **【🔨修正】** 一部のキャラクター情報がない場合に、アチーブメントやバッグの同期に失敗することがある問題を修正しました。
- **【🔨修正】** 現在のアカウントで同じ装備を一意に特定できる場合は、前回装備していたキャラクターの情報が保持されます。特定できない場合は不明のままになります。
- **【🔨修正】** インストーラーが古いバージョンを更新として案内する問題を修正しました。

## 利用時の注意

2.1.7.0 からはアプリの更新確認でアップグレードできます。先に他のバージョンを終了してください。`Userdata.db` が複数ある場合は、パス、サイズ、更新日時を確認して選択してください。手動で上書きしないでください。

[変更履歴の全文](/jp/statements/update-log)

[アカウントとデータベースの引き継ぎ](/jp/advanced/msix-migration)

[インストールガイド](/jp/quick-start) · [問題を報告](/jp/statements/bug-report)

[简体中文](/zh/statements/latest) · [繁體中文](/tw/statements/latest) · [English](/en/statements/latest) · [日本語](/jp/statements/latest) · [Bahasa Indonesia](/id/statements/latest) · [Русский](/ru/statements/latest)
