---
pageClass: link-box
externalLinkIcon: false
category: [功能, 教程]
comment: false
icon: iconfont icon-launch
order: 5
description: 胡桃延續版 · 快速開始
banner: https://img.alicdn.com/imgextra/i1/1797064093/O1CN01FkOS5H1g6e1z8LCaD_!!1797064093.png
---

# 快速開始

::: info 胡桃非官方延續版（HutaoUE）
[胡桃延續版 · Windows x64](/tw/download)

安裝前核對 Dakang233 Root CA 和發行者 SnapHutaoExtended。請先完全結束舊版胡桃，包含通知區域中的背景程式，再啟動 2.1.7.0 或更新版本。

找到一個 `Userdata.db` 時，程式會先備份再開啟。找到多個資料庫時，請依來源、完整路徑、大小及修改時間選擇。取消會結束程式。也可以在資料夾頁或設定中選擇未列出的資料庫所在資料夾。

首次啟動的資源約為 687.5 MiB。目前各畫質及套件選項共用同一套還原資源。你也可以略過預先下載，使用時再取得。
:::

遵循這篇快速開始文檔，你將可以快速地將胡桃工具箱設置為可用狀態。

::: tip 下載最新版本
前往 [**下載頁面**](/tw/download) 獲取最新版本安裝包
:::

## <HopeIcon icon="iconfont icon-windows" size="1.7rem" color="rgb(0, 168, 232)" /> 最低系統要求

| 要求                  | 規格                                                                                                                                                                                                 |
|---------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **最低可運行系統版本**       | Windows 10 Build 19045.5371 (22H2)<br/> Windows 11 Build 22621 (22H2)                                                                                                                              |
| **推薦系統版本**          | Windows 11 Build 26100 (24H2) 或更高版本                                                                                                                                                                |
| **必要組件**            | Windows Update, App Installer, **MSVC 運行庫**                                                                                                                                                                      |
| 可選組件                | WebView2 Runtime                                                                                                                                                                      |

**不支持的系統版本**：

1. Windows 企業版，包括**LTSC 和 LTSB 分支** 
2. Windows IoT 版本 
3. **精簡版/修改版系統，所有來自非微軟官方完整版系統包括第三方提供鏡像系統的問題均不會積極處理**，請前往 [windows](https://www.microsoft.com/software-download/windows11) 網站獲取最新版系統鏡像安裝。 
4. Windows Insider 預覽版本的問題將視情況可能不會被積極處理。 
5. Windows 10 版本已結束生命週期支持，其問題將不會得到處理，請升級到最新的系統版本並嘗試復現。 

> **2025年1月發佈的 Windows [KB5049981](https://support.microsoft.com/en-us/topic/january-14-2025-kb5049981-os-builds-19044-5371-and-19045-5371-12f3788f-6e7d-4524-8ab3-27d1666e0510) 補丁是在 Windows 10 平臺運行 Snap Hutao 的必要條件，其已包含在 Windows 10 Build 19045.5371 及更高版本中。**

## <HopeIcon icon="iconfont icon-cache" size="1.8rem" color="rgb(128, 161, 255)" /> 下載胡桃延續版

從[下載頁](/tw/download)取得 x64 安裝程式。胡桃延續版 可與原版、Remastered、Snap.Furina 並存。

::: warning Dakang233 Root CA
安裝程式會要求管理員權限。請僅在信任 Dakang233 Root CA 時確認。此根憑證會加入本機受信任的根憑證授權單位，影響這部電腦的所有使用者。程式碼簽署發行者為 SnapHutaoExtended。

安裝程式 `Snap.Hutao.Extended.Deployment` 會將根憑證和中繼憑證安裝到本機憑證存放區。請核對下方根憑證的 SHA-256 指紋與簽章鏈。

`SnapHutaoExtended` → `Dakang233 Code Signing Issuing CA 01` → `Dakang233 Root CA`

SHA-256  `94135C0CF2716E9F7371C9CAFCF9DE242E1267B293E25F58AB6C28F8787A900D`
:::

## <HopeIcon icon="iconfont icon-update" size="1.5rem" color="rgb(255, 185, 0)" /> 更新胡桃延續版

在應用程式中檢查更新，或重新執行最新版安裝程式。

延續版有獨立的 [App Installer 資訊清單](https://static-hutao.dakang233.com/_assets/Snap.Hutao.Extended.appinstaller)。Windows 啟動別名為 `snap-hutao-extended.exe`，自訂通訊協定為 `snap-hutao-extended://`。

解除安裝前請先[確認資料庫與備份位置](/tw/advanced/msix-migration)。在 Windows 設定的「已安裝的應用程式」中選擇「胡桃延續版」或「Snap Hutao Extended」。

[建置與驗證用戶端](/tw/development/build) · [技術棧與特別感謝](/tw/development/credits)

相容的資料庫直接使用。只有舊結構需要升級時，才先驗證副本，再使用交易升級。帳號、遊戲帳號、便箋、祈願紀錄和設定都會保留。服務仍可能要求重新驗證身分。

[保留帳號與資料庫](/tw/advanced/msix-migration)

## <HopeIcon icon="iconfont icon-expansion" size="1.7rem" color="rgb(7, 163, 161)" /> 安裝可選組件

通過可選組件，胡桃工具箱能夠更高效地實現一些功能，儘管它們不是強制要求的組件，但可以顯著改善用戶體驗。

### <img src="/images/202312/MSEdge.webp" alt="Edge" width="20" height="20"> WebView2 運行時

WebView2 運行時由微軟提供，允許胡桃工具箱內嵌低開銷的瀏覽器組件。此組件用於實現米遊社賬號的 WebView2 登錄功能。

你可以在[微軟官網](https://developer.microsoft.com/zh-cn/microsoft-edge/webview2/)底部找到 `常青獨立安裝程序`，選擇 `x64` 下載並安裝。

### <img src="/images/202409/Microsoft-logo.svg" alt="Microsoft" width="20" height="20"> Segoe Fluent Icons 字體

此字體由微軟提供，可優化胡桃工具箱的圖標顯示效果。缺少該字體可能導致部分圖標顯示不佳。

點擊[此鏈接](https://aka.ms/SegoeFluentIcons)下載字體壓縮包，解壓後右鍵安裝字體到系統。

### <img src="/images/202409/Microsoft-logo.svg" alt="Microsoft" width="20" height="20"> MSVC 運行庫（MSVCRT）

MSVC 運行庫是解鎖幀率功能的必要組件。如提示“缺少 XXX.dll”或“缺少 XXX 組件”，請安裝最新版 MSVCRT。

點擊[此鏈接](https://aka.ms/vc14/vc_redist.x64.exe)下載 MSVC 運行庫（x64）v14.50 安裝文件並完成安裝。

## <HopeIcon icon="iconfont icon-adduser" size="1.7rem" color="rgb(7, 163, 161)" /> 添加第一個米遊社賬號

在主界面點擊左下角文檔按鈕和設置按鈕中間的賬號面板。在彈出的米遊社賬號面板中，根據賬號類型選擇登錄方式。

無論使用哪種方式，請確保賬號已通過官方應用初始化。否則 Snap Hutao 無法正確獲取賬號信息。

:::: tabs

== 米遊社手機驗證碼登錄

::: warning
請確認米遊社賬號已綁定國服賬號。
:::

1. 點擊“手機驗證碼”按鈕，填寫手機號併發送驗證碼。
2. 填寫驗證碼後確認，稍等片刻即可添加賬號。

== 米遊社掃碼登錄

::: warning
請確認米遊社賬號已綁定國服賬號。
:::

1. 點擊“掃碼登錄”按鈕，等待二維碼加載。
2. 用米遊社 App 掃碼並確認登錄。
3. 稍等片刻，胡桃工具箱將添加賬號。

== HoYoLAB 密碼登錄

::: warning
請確認 HoYoLAB 賬號已綁定國際服賬號。
:::

1. 點擊“密碼登錄”按鈕，填寫賬號密碼並確認。
2. 稍等片刻，賬號將被添加。

== HoYoLAB 社媒賬號登錄

此方式依賴 WebView2 運行時組件。

::: warning
HoYoLAB 默認阻止中國大陸網絡連接。
:::

1. 點擊“三方登錄”按鈕並通過 WebView2 登錄。
2. 稍等片刻，賬號將被添加。

== Cookies 登錄

::: warning
請妥善保存 Cookie 信息，避免賬號風險。
:::

通過手動輸入 SToken 提交 Cookie 登錄。

1. 點擊目標 App 圖標選擇“手動輸入”。
2. 輸入有效 Cookie 並確認，稍等片刻賬號將被添加。
::::

## <HopeIcon icon="iconfont icon-ask" size="1.7rem" color="var(--theme-color)" /> 安裝常見問題

### 為什麼程序中的圖標會出現亂碼現象

- Windows 10 用戶可通過安裝 `Segoe Fluent Icons` 字體解決問題。
- 在安裝時選擇“為系統所有用戶安裝”。

### 能否通過修復系統組件解決安裝問題

根據錯誤提示修復缺失組件，但 Snap Hutao 開發組不會提供支持。

---

::: warning
以下疑難排解僅適用於從專案發佈管道取得且已簽署的 MSIX。若該版本未提供已簽署的 MSIX，請使用 `Snap.Hutao.Extended.Deployment.exe`。
:::

### 我的計算機無法打開 MSIX 格式的安裝包

檢查系統是否缺少 App Installer。

1. 安裝 [App Installer](https://apps.microsoft.com/detail/9NBLGGH4NNS1?hl=en-us&gl=US)。
2. 確保使用官方 Windows 10 或 11 鏡像安裝系統。

### MSIX 安裝包提示 `無法驗證此應用包的發佈者證書`

安裝程式會要求管理員權限。請僅在信任 Dakang233 Root CA 時確認。此根憑證會加入本機受信任的根憑證授權單位，影響這部電腦的所有使用者。程式碼簽署發行者為 SnapHutaoExtended。

### MSIX 安裝包提示組策略錯誤或需要開發者許可證

1. 打開Windows 設置
2. 打開“系統-開發者選項”
3. 開啟“開發人員模式”的開關

---

### 安裝 MSIX 包時失敗並出現錯誤提示

| 錯誤信息              | 原因                             |
| --------------------- | -------------------------------- |
| `0x80040154` 錯誤代碼 | 錯誤的 Windows 用戶賬戶權限      |
| `應用未啟動` 錯誤提示 | App Installer 權限錯誤或已被破壞 |
| `0x80073CF0` 錯誤代碼 | 錯誤的目錄權限                   |
| `0x80070005` 錯誤代碼 | 錯誤的 Windows 用戶賬戶權限      |
| `0x80070570` 錯誤代碼 | 錯誤的 Windows 用戶賬戶權限      |
| `0x8007065E` 錯誤代碼 | 錯誤的 Windows 用戶賬戶權限      |

#### 解決步驟

1. 在開始菜單右鍵選擇 `PowerShell (管理員)`。
2. 執行以下代碼完成安裝：

   ```PowerShell
   Add-AppxPackage -Path <在這裡填寫安裝包的完整路徑，路徑裡需要包含 .msix，<>括號請刪除>
   ```

3. 無紅色錯誤提示即表示安裝成功。
