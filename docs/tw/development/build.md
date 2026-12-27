---
title: "建置與驗證用戶端"
order: 1
comment: false
---

# 建置與驗證用戶端

在 Windows x64 上安裝 .NET 11 SDK、Windows SDK 和 Visual Studio 的 C++ 桌面開發工具。以下命令均在[用戶端原始碼](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended)根目錄執行。

使用 Visual Studio 開啟[主要方案](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/blob/main/src/Snap.Hutao.Extended/Snap.Hutao.Extended.slnx)。用戶端和資料庫專案共用存放庫中的[原始碼產生器](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/tree/main/src/Snap.Hutao.Extended.SourceGeneration)。專案和受控命名空間使用 `Snap.Hutao.Extended` 前綴，保留舊版資料庫識別碼、原生 DLL 名稱、外掛程式 WinRT 合約與服務名稱。

## 建置與測試

```powershell
dotnet tool restore
dotnet cake --publishAot=false
dotnet test src/Snap.Hutao.Extended/Snap.Hutao.Extended.Test -c Release
dotnet run --project src/Snap.Hutao.Extended/Snap.Hutao.Extended.Database.Schema -c Release -p:SkipDatabaseGeneration=true -- . --verify
```

本機 Cake 建置會略過正式簽章。安裝正式版請使用[安裝指南](/tw/quick-start)列出的發佈管道。

## 封裝前檢查

先將 `$publishDir` 設為實際發佈目錄。下列命令會檢查 ReadyToRun 的資源與執行階段。驗證 Native AOT 時請將 `R2R` 換成 `NativeAOT`。

```powershell
./scripts/Test-PackageRuntime.ps1 -PublishDirectory $publishDir -RuntimeKind R2R
```

若要重新產生圖示，請先安裝 Pillow。指令碼會在無字版原畫上加上 EXTENDED 標誌，可用 `--font` 指定字型。

```powershell
python scripts/Export-ExtendedIcons.py
```

## 偵錯時使用本機資源

可在受信任的本機或區域網路鏡像依原有路徑提供已驗證的安裝套件、中繼資料、首次啟動 ZIP 和圖片。啟動 Debug 用戶端前，將 `HUTAO_DEV_ASSET_ORIGIN` 設為鏡像的 HTTP 或 HTTPS 位址。僅接受迴圈或私人 IPv4 位址，可指定連接埠，請勿加入帳密、子目錄、查詢參數或片段。

鏡像應直接回應公開資源的 `GET` 和 `HEAD` 要求，請勿重新導向。Release 組建不包含此功能，繼續從 R2 和 GitHub 取得資源。

[原始碼與儲存庫](/tw/development/repositories) · [安裝程式](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Deployment) · [技術棧與特別感謝](/tw/development/credits) · [安裝與更新](/tw/quick-start)
