---
description: "本次更新改善了 Yae 成就與背包物品同步，修正部分裝備歸屬遺失的問題。用戶端及安裝程式現已採用「胡桃延續版」這個名稱。"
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

本次更新改善了 **Yae 成就與背包物品同步**，修正部分裝備歸屬遺失的問題。用戶端及安裝程式現已採用「胡桃延續版」這個名稱。

## 🎉 新增功能

- **【🎉新增】** 安裝程式新增簡體中文、繁體中文與英文介面，可依 Windows 偏好的介面語言顯示。
- **【🎉新增】** 若本次只取得物品資料，背包同步完成後會提示未能取得裝備歸屬。

## ✨ 功能改善

- **【✨改善】** 開始功能表、視窗標題和安裝程式統一顯示「胡桃延續版」。設定頁會顯示全稱「胡桃非官方延續版」及簡稱 HutaoUE。
- **【✨改善】** 更新 Yae.Lib 至 5.6.1，改善成就與背包物品同步對不同遊戲版本的相容性。

## 🔨 問題修正

- **【🔨修正】** 修正缺少部分角色資料時，可能無法同步成就或背包物品的問題。
- **【🔨修正】** 修正背包同步可能遺失裝備歸屬的問題。若目前帳號下只有一件裝備符合，便會保留原有歸屬，無法確認時顯示為未知。
- **【🔨修正】** 修正安裝程式將較舊的線上版本誤認為可用更新的問題。

## 使用提示

從 2.1.7.0 升級時，直接檢查更新即可，無需解除安裝。請先退出其他版本。若偵測到多個 `Userdata.db`，請依路徑、大小和修改時間選擇，避免手動覆寫。

[完整更新紀錄](/tw/statements/update-log)

[保留帳號與資料庫](/tw/advanced/msix-migration)

[安裝指南](/tw/quick-start) · [回報問題](/tw/statements/bug-report)

[简体中文](/zh/statements/latest) · [繁體中文](/tw/statements/latest) · [English](/en/statements/latest) · [日本語](/jp/statements/latest) · [Bahasa Indonesia](/id/statements/latest) · [Русский](/ru/statements/latest)
