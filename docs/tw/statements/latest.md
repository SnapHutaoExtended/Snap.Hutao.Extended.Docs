---
description: "本次更新恢復受伺服器即時授權的一般遊戲注入，預設關閉，只有已註冊並登入的胡桃雲帳號在獲得伺服器允許後才能使用。"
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

本次更新恢復了**受伺服器即時授權的一般遊戲注入**。此功能預設關閉，只有已註冊並登入的胡桃雲帳號在獲得伺服器允許後才能使用；Embedded Yae 繼續保持獨立授權。

## 🎉 新增功能

- **【🎉新增】** 一般遊戲注入預設關閉。用戶端每次啟動前都會即時查詢伺服器，僅在伺服器全域開啟或目前裝置獲准時下載注入檔案；離線、未登入、未獲授權或伺服器不可達時按一般方式啟動遊戲。
- **【🎉新增】** 伺服器支援全域關閉、全域開啟和指定機器白名單，授權與胡桃雲帳號及裝置綁定；狀態查詢和下載入口都要求有效登入憑證，變更即時生效。
- **【🎉新增】** 用戶端只載入通過 Authenticode 驗證且簽章憑證受信任的注入外掛，同時驗證伺服器產物雜湊和短時租約；注入相關檔案儲存在專用快取中，應用程式啟動完成十分鐘後自動清理。

## 使用提示

從 2.1.10.0 升級可直接檢查更新，無需卸載或遷移 `Userdata.db`。一般注入的開關只在伺服器授權有效時可開啟，舊設定不會繞過即時檢查；一般啟動和 Embedded Yae 保持獨立。

[完整更新紀錄](/tw/statements/update-log)

[保留帳號與資料庫](/tw/advanced/msix-migration)

[安裝指南](/tw/quick-start) · [回報問題](/tw/statements/bug-report)

[简体中文](/zh/statements/latest) · [繁體中文](/tw/statements/latest) · [English](/en/statements/latest) · [日本語](/jp/statements/latest) · [Bahasa Indonesia](/id/statements/latest) · [Русский](/ru/statements/latest)