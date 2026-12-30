---
title: "疑難排解"
description: "本頁依建置、載入、執行緒和資源問題提供診斷方式。從第一個具體錯誤開始檢查，修正後重新執行對應案例。"
order: 19
---

# 疑難排解

本頁依建置、載入、執行緒和資源問題提供診斷方式。從第一個具體錯誤開始檢查，修正後重新執行對應案例。

## 概觀

### MSB3073 / MIDL

查看 Exec 首個錯誤；檢查 Windows SDK、cl.exe、已還原 WinMD 和 `project.assets.json`。

### NU1507

依實際套件來源設定 packageSourceMapping。

### CsWinRT1028 / 1034

跨 ABI 實作型別使用 partial；動態 WinRT 轉換使用 DynamicWindowsRuntimeCast。

### C3779

包含或匯入定義成員的 WinRT 投影（如 Controls.Primitives 的 ButtonBase）。

### 0x8001010E / RPC_E_WRONG_THREAD

在 UI 執行緒取得 `CaptureDispatcher()`（C++ 為 `context.Dispatcher()`），將發送器保存至背景工作。背景處理一般資料，透過 `InvokeAsync` 在 UI 執行回呼。C# WinUI 非同步事件使用 `RunOnUiAsync` 建立外掛程式執行階段的同步內容；由 UI 執行緒進入。主機與 Native AOT 外掛程式各有 Managed 執行階段和同步內容。

### DLL load / export

使用 C# Native AOT Publish 或 C++ x64 Build；檢查 native PE、HutaoPluginCreate 匯出和相依 DLL。

### XAML / PRI

核對 DLL 與 PRI 基名、metadataProvider 全名、元件 URI 及 XBF EmbeddedData。

### Binding

C# AOT 的 `{Binding}` 使用產生的 `ICustomPropertyProvider` 存取 ViewModel 屬性。將 ViewModel 宣告為 partial，新增 `[WinRT.GeneratedBindableCustomProperty]` 並實作 `INotifyPropertyChanged`。`x:Bind` 在編譯時產生存取程式碼。使用 `PackageDirectory` 組成資源絕對路徑；編譯型元件使用正確的 URI。

### 遊戲附加程式庫未載入

先確認套件是 SDK 2 原生外掛程式、已核准且處於啟用狀態，資訊清單同時包含 `game-libraries` 與 `gameLibraries`，而且程式庫檔案是唯一的頂層 `inject/*.dll`。接著檢查啟動流程：遊戲必須由符合版本要求的胡桃啟動、本機一般注入總開關已開啟、胡桃雲帳號已註冊並登入、伺服器策略為全域允許或目前裝置已獲准，且目前的遊戲版本有對應產物、協定有效。離線、伺服器無法連線、裝置未獲准、授權遭撤銷，或租約／產物雜湊／Authenticode 驗證失敗時，主機都會改用一般啟動，附加程式庫不會進入遊戲。PrototypeHost 不會執行這條流程，請在正式主機核對主機記錄與外掛程式狀態。

主機只會載入資訊清單明確宣告且雜湊一致的程式庫，不會因為 `inject/` 目錄裡出現 DLL 就自動注入。請檢查套件內的檔案是否誤放在子目錄、超過 16 個項目，或使用 Managed 組件。

### 私有相依 DLL 衝突

與管理進入點同目錄的頂層 `*.dll`，會作為外掛程式的私有相依檔案一併預留並核對雜湊。若同名 DLL 已由其他外掛程式保留，或處理程序中已載入同名但路徑、雜湊不同的模組，主機會回報衝突；請將私有的原生相依檔案改成不衝突的檔名，同步更新匯入表後重新封裝。請勿將系統 DLL 或主機現有的 Windows App SDK 元件複製到套件中。

## 範例


```powershell
dotnet publish .\samples\CSharpAot\TestPlugin.Aot.csproj -c Release -p:Platform=x64 -p:PublishProfile=NativeAot -tl:off -v:normal
```


## 原始碼

- [`build`](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/tree/main/src/Snap.Hutao.Extended.Plugin.SDK/build)
- [`samples/CppCompiled`](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/tree/main/src/Snap.Hutao.Extended.Plugin.SDK/samples/CppCompiled)

## 另請參閱

- [API 參考](./PluginSDK2-API.md)
- [開發 XAML 頁面](./PluginSDK2-Xaml.md)
- [建置和測試外掛程式](./PluginSDK2-Testing.md)
