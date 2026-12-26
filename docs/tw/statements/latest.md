---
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

# Snap.Hutao.Extended 2.1.7.0

安裝前核對 Dakang233 Root CA 和發行者 SnapHutaoExtended。請先完全結束舊版胡桃，包含通知區域中的背景程式，再啟動 2.1.7.0 或更新版本。

找到一個 `Userdata.db` 時，程式會先備份再開啟。找到多個資料庫時，請依來源、完整路徑、大小及修改時間選擇。取消會結束程式。也可以在資料夾頁或設定中選擇未列出的資料庫所在資料夾。

相容的資料庫直接使用。只有舊結構需要升級時，才先驗證副本，再使用交易升級。帳號、遊戲帳號、便箋、祈願紀錄和設定都會保留。服務仍可能要求重新驗證身分。

新資料庫預設存放於 `文件\Hutao`。既有的持久資料庫繼續在原處使用。`Packages` 中的資料庫會完整轉存。若目標已有同名資料庫，程式會在 `Snap.Hutao.Extended.Libraries` 建立獨立目錄。原始備份位於 `文件\Hutao\Snap.Hutao.Extended.Backups`，請連同資料庫日誌一起保存。備份含個人資料，請勿公開上傳。

用 2.1.6.0 或更早版本匯入的副本可能不含帳號。請選擇仍有完整紀錄的原始資料庫。各資料庫不會自動合併。若兩個資料庫均有新紀錄，請保留兩者，切勿手動覆寫。若資料庫損壞、正在使用或版本無法辨識，啟動會停止。請檢查路徑與權限，關閉其他用戶端後重試。

[保留帳號與資料庫](/tw/advanced/msix-migration)

[安裝指南](/tw/quick-start) · [更新歷史](/tw/statements/update-log) · [回報問題](/tw/statements/bug-report)

[简体中文](/zh/statements/latest) · [繁體中文](/tw/statements/latest) · [English](/en/statements/latest) · [日本語](/jp/statements/latest) · [Bahasa Indonesia](/id/statements/latest) · [Русский](/ru/statements/latest)
