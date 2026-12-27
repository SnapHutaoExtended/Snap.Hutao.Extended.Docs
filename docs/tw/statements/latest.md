---
description: "本次更新統一了外掛程式開發工具和專案的命名，並修正 C# 外掛程式範本首次編譯失敗的問題。"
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

本次更新統一了**外掛程式開發工具和專案的命名**，並修正 C# 外掛程式範本首次編譯失敗的問題。

## ✨ 功能改善

- **【✨改善】** 用戶端、安裝程式和外掛程式工具的專案名稱統一採用 `Snap.Hutao.Extended` 前綴。開發文件已同步更新專案路徑、建置指令和[外掛程式入門範例](/tw/development/PluginSDK2-GettingStarted)。
- **【✨改善】** 外掛程式 SDK 的套件名稱改為 `Snap.Hutao.Extended.Plugin.SDK`。主程式繼續使用原有的 WinRT 服務與合約識別碼。

## 🔨 問題修正

- **【🔨修正】** 修正使用 C# 範本建立外掛程式後，首次單獨編譯專案時可能找不到 `Plugin_XamlTypeInfo` 的問題。

## 使用提示

從 2.1.8.0 升級時，直接檢查更新即可，無須解除安裝或手動移轉 `Userdata.db`。舊版中指向「養成計劃」的連結仍可使用。

[完整更新紀錄](/tw/statements/update-log)

[保留帳號與資料庫](/tw/advanced/msix-migration)

[安裝指南](/tw/quick-start) · [回報問題](/tw/statements/bug-report)

[简体中文](/zh/statements/latest) · [繁體中文](/tw/statements/latest) · [English](/en/statements/latest) · [日本語](/jp/statements/latest) · [Bahasa Indonesia](/id/statements/latest) · [Русский](/ru/statements/latest)
