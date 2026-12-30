---
title: "建置和測試外掛程式"
description: "使用 PrototypeHost 驗證外掛程式的 ABI、頁面和生命週期，再於正式應用程式驗證實際服務與 UI 整合。"
order: 18
---

# 建置和測試外掛程式

使用 PrototypeHost 驗證外掛程式的 ABI、頁面和生命週期，再於正式應用程式驗證實際服務與 UI 整合。

## 步驟

在 SDK 根目錄開啟 `Snap.Hutao.Extended.Plugin.SDK.slnx`，選擇 Debug | x64，建置方案。發佈 Samples/TestPlugin.Aot 的 NativeAot 設定，執行下列封裝命令。將 PrototypeHost 設為啟始專案，F5，選擇範例套件並執行 Inspect and load。
```powershell
pwsh -File .\build\Pack-Samples.ps1 -Configuration Debug
```

對 CSharpAot、CppCore、CppCompiled 三種外掛程式分別執行下列案例；測試主機使用 JitRelease 與 NativeAot 發佈設定，正式應用程式分別測試一般 .NET 及 Native AOT。

| 成員 | 描述 |
| --- | --- |
| Load / enable | 確認信任後顯示導覽和命令，記錄成功。 |
| Views | 開啟、關閉、重新開啟；依頁面生命週期釋放事件訂閱。 |
| Settings | 讀、寫、重設、觀察變更，重啟後讀取持續性值。 |
| Commands / ABI | 執行命令、選擇或取消對話方塊、驗證通知與跨執行緒發送。 |
| Disable / uninstall | 貢獻消失；重新啟用恢復；解除安裝保留使用者資料。 |
| Update / rollback | 相同 ID 高版本暫存、重啟套用、啟用；測試失敗復原與雜湊驗證。 |
| Game path | 測試主機回傳 fixture；正式主機回傳實際路徑或空字串。 |
| Game libraries | PrototypeHost 不會載入遊戲附加程式庫；須在符合一般注入授權條件的正式主機中，驗證宣告的程式庫確實載入及其遊戲內行為。 |

### PrototypeHost 的邊界

PrototypeHost 用於快速驗證主機處理程序內的 SDK 2 合約、檢視與生命週期，不會執行一般遊戲注入，也沒有 `gameLibraries` 的啟動與載入流程。涉及遊戲附加程式庫的外掛程式，須在正式 Snap.Hutao.Extended 中驗證，且外掛程式授權、Island 與資訊清單中的附加程式庫都必須通過驗證。

PrototypeHost 以主機版本 `1.0.0` 啟用測試套件。若正式外掛程式套件宣告了更高的 `minHostVersion`，會被此測試主機的版本檢查擋下；這是 PrototypeHost 的限制，不應因此降低正式套件的相容性要求。需要完整主機服務時，請使用對應版本的正式應用程式進行測試。


## 範例


```powershell
dotnet build .\samples\CSharpAot\TestPlugin.Aot.csproj -c Release -p:Platform=x64 -p:PublishAot=false -p:SelfContained=false -o .\artifacts\managed-fixture
pwsh -File .\build\Test-Packaging.ps1 -ManagedDll .\artifacts\managed-fixture\TestPlugin.Aot.dll
```


## 原始碼

- [`tests/PrototypeHost`](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/tree/main/src/Snap.Hutao.Extended.Plugin.SDK/tests/PrototypeHost)
- [`build`](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/tree/main/src/Snap.Hutao.Extended.Plugin.SDK/build)

## 另請參閱

- [建立第一個外掛程式](./PluginSDK2-GettingStarted.md)
- [外掛程式套件格式](./PluginSDK2-Packages.md)
- [疑難排解](./PluginSDK2-EngineeringNotes.md)
