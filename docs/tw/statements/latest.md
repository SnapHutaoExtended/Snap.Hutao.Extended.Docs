---
description: "本次更新恢復了胡桃通行證、雲端統計和線上背景，新增幽境危戰統計。一般遊戲注入已停用，Embedded Yae 仍可獨立使用。"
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

# 2.1.10.0 Release

本次更新恢復了**胡桃通行證、雲端統計和線上背景**，新增幽境危戰統計。一般遊戲注入已停用，Embedded Yae 仍可獨立使用。

## 🎉 新增功能

- **【🎉新增】** 「幽境危戰」保留「官方熱門角色」，新增「胡桃雲統計」。可切換本期與上期、單人與多人，查看角色使用率、各難度通關人數、平均用時與最快用時。確認提交後才會計入統計，同一期同一帳號在每種模式下只計一次。
- **【🎉新增】** 設定中新增「分享當機摘要」，預設關閉。開啟後，用戶端下次啟動時會向胡桃雲傳送應用程式版本、Windows 主要版本與錯誤類別。關閉會清除待傳送的摘要。

## ✨ 功能改善

- **【✨改善】** 「幻想真境劇詩」可分別查看本期和上期的樣本數與角色統計。全球祈願統計在暫無樣本時顯示提示，載入失敗後可手動重新整理。
- **【✨改善】** 官方啟動器桌布與必應每日一圖優先從圖片提供者取得。胡桃每日一圖及舊版桌布介面繼續可用。
- **【✨改善】** 維護者可在胡桃雲後台預覽、發佈、編輯和撤回公告，並指定語言和用戶端版本。

## 🔨 問題修正

- **【🔨修正】** 修正註冊胡桃通行證或重設密碼時可能無法寄送驗證碼的問題。寄送失敗時會明確提示。
- **【🔨修正】** 修正深境螺旋換期後部分統計遺失、重複上傳影響排名，以及全球祈願統計遺漏部分祈願池和樣本的問題。
- **【🔨修正】** 修正部分角色攻略連結失效的問題。沒有直達連結時，可在官方社群搜尋該角色的攻略。

## 使用提示

從 2.1.9.0 升級可直接檢查更新，無需解除安裝或搬移 `Userdata.db`。2.1.10.0 無法開啟一般遊戲注入，舊設定也不會恢復此功能。一般啟動與 Embedded Yae 不受此限制。

[完整更新紀錄](/tw/statements/update-log)

[保留帳號與資料庫](/tw/advanced/msix-migration)

[安裝指南](/tw/quick-start) · [回報問題](/tw/statements/bug-report)

[简体中文](/zh/statements/latest) · [繁體中文](/tw/statements/latest) · [English](/en/statements/latest) · [日本語](/jp/statements/latest) · [Bahasa Indonesia](/id/statements/latest) · [Русский](/ru/statements/latest)
