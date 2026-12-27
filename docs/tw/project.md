---
headerDepth: 2
category: [公告, 項目, 功能]
comment: false
icon: iconfont icon-workingDirectory
order: 6
description: 胡桃非官方延續版（HutaoUE）由 SnapHutaoExtended 獨立維護，提供遊戲啟動、祈願紀錄、成就管理與即時便箋等功能。
---

# 項目說明

**胡桃非官方延續版（HutaoUE）** 由 SnapHutaoExtended 基於胡桃工具箱及胡桃重製版獨立維護，與 DGP Studio 及重製版團隊沒有隸屬關係。開始功能表、視窗及安裝程式中顯示的名稱為「胡桃延續版」。

[保留帳號與資料庫](/tw/advanced/msix-migration) · [原始碼與儲存庫](/tw/development/repositories) · [貢獻指南](/tw/development/contribute)

## 胡桃能解決的原神桌面端缺陷

|         功能         | 移動端                    | 桌面端                   | 胡桃的方案                                                            |
| :------------------: | ------------------------- | ------------------------ | --------------------------------------------------------------------- |
|   **遊戲賬號切換**   | 已登錄的賬號會被記錄      | 註銷後賬號不會被記錄     | [高級啟動器 - 賬號切換](features/game-launcher.md#賬號保存)           |
|    **服務器切換**    | 無                        | 無                       | [高級啟動器 - 服務器切換](features/game-launcher.md)                  |
|   **祈願記錄導出**   | 無                        | 無                       | [祈願記錄導出](features/wish-export.md)                               |
|     **每日簽到**     | 米遊社客戶端              | 僅國際服用戶可在網頁簽到 | [賬號面板 - 簽到](features/mhy-account-switch.md)                     |
|     **實時便箋**     | 米遊社客戶端              | 無                       | [實時便箋](features/real-time-notes.md)                               |
| **派遣完成通知推送** | 通過移動端遊戲推送通知    | 無                       | [實時便箋推送消息](features/real-time-notes.md)                       |
|   **深淵數據查詢**   | 米遊社客戶端              | 僅國際服用戶可在網頁查詢 | [深境螺旋](features/hutao-API.md)                                     |
|     **養成計劃**     | 米遊社客戶端              | 僅國際服用戶可在網頁使用 | [養成計劃](features/develop-plan.md#養成計劃)                         |
|   **Discord 狀態**   | 無                        | 國際服客戶端可用         | [高級啟動器 - Discord Activity](features/game-launcher.md#高級啟動器) |

## 完整功能一覽

- [遊戲內公告及倒計時](features/dashboard.md)
- [米哈遊論壇多賬號登錄支持](features/mhy-account-switch.md)
  - 支持以網頁登錄和輸入 Cookie 的方式登錄米遊社和 HoYoLAB
  - 支持簽到獎勵
  - 支持自動簽到
- [高級啟動器](features/game-launcher.md)
  - 服務器切換
  - 遊戲賬號切換
  - 自定義遊戲幀率（停止支持）
  - 遊戲補丁包下載
  - 自定義遊戲啟動參數
  - 自定義應用啟動
  - 延遲啟動
- [祈願記錄管理](features/wish-export.md)
  - 從遊戲數據中一鍵更新數據
  - 導入 / 導出 UIGF 祈願數據文件
  - 祈願活動計時
  - 祈願活動歷史查詢
  - 全局祈願數據統計（暫時停止支持）
- [成就管理](features/achievements.md)
  - 從遊戲數據中刷新數據（正在尋找解決方案）
  - 導入/導出 UIAF 數據文件
- [實時便箋](features/real-time-notes.md)
  - 支持多賬號實時便箋
  - 自定義刷新間隔
  - Windows 原生通知推送
- [我的角色](features/character-data.md)
  - 支持多數據源同步數據
  - 導出我的角色數據至剪貼板
- [深境螺旋/幻想真境劇詩](features/hutao-API.md)
  - 每期怪物和淵月祝福詳情
  - 同步深境螺旋分詳情戰鬥數據
  - 胡桃深淵數據庫（暫時停止支持）
    - 角色使用率
    - 角色出場率
    - 隊伍出場統計
    - 角色持有率
- [養成計劃](features/develop-plan.md)
  - 支持從實時數據和 WIKI 數據創建角色和武器養成計劃
  - 支持多計劃存檔
- WIKI 數據
  - [角色資料](features/character-wiki.md)
  - [武器資料](features/weapon-wiki.md)
  - [怪物資料](features/monster-wiki.md)
- [胡桃賬號系統](features/hutao-settings.md#胡桃帳號)
  - 祈願數據備份
  - 祈願統計預測
