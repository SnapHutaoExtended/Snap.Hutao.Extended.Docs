---
title: "クライアントのビルドと検証"
order: 1
comment: false
---

# クライアントのビルドと検証

Windows x64 に .NET 11 SDK、Windows SDK、Visual Studio の C++ デスクトップ開発ツールをインストールします。以下のコマンドは[クライアントリポジトリ](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended)のルートで実行します。

Visual Studio で[メインソリューション](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/blob/main/src/Snap.Hutao.Extended/Snap.Hutao.Extended.slnx)を開きます。クライアントとデータベースのプロジェクトは同梱の[ソースジェネレーター](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/tree/main/src/Snap.Hutao.Extended.SourceGeneration)を共有します。プロジェクトとマネージド名前空間の接頭辞は `Snap.Hutao.Extended` です。既存のデータベース識別子、ネイティブ DLL 名、プラグインの WinRT コントラクトとサービス名は維持されます。

## ビルドとテスト

```powershell
dotnet tool restore
dotnet cake --publishAot=false
dotnet test src/Snap.Hutao.Extended/Snap.Hutao.Extended.Test -c Release
dotnet run --project src/Snap.Hutao.Extended/Snap.Hutao.Extended.Database.Schema -c Release -p:SkipDatabaseGeneration=true -- . --verify
```

ローカルの Cake ビルドでは正式な署名を省略します。署名済みの正式版は[インストールガイド](/jp/quick-start)の配布元から入手してください。

## パッケージ化前の確認

`$publishDir` に発行先ディレクトリを指定します。以下のコマンドで ReadyToRun のリソースとランタイムを確認できます。Native AOT の場合は `R2R` を `NativeAOT` に置き換えてください。

```powershell
./scripts/Test-PackageRuntime.ps1 -PublishDirectory $publishDir -RuntimeKind R2R
```

アイコンを再生成する場合は、先に Pillow をインストールしてください。スクリプトは文字のない原画に EXTENDED ロゴを配置します。`--font` でフォントを指定できます。

```powershell
python scripts/Export-ExtendedIcons.py
```

## デバッグ時のローカルリソース

検証済みのパッケージ、メタデータ、初回起動用 ZIP、画像は元のパスで信頼できるローカルまたは LAN ミラーから配信できます。Debug 版の起動前に、`HUTAO_DEV_ASSET_ORIGIN` にループバックまたはプライベート IPv4 アドレスを使った HTTP または HTTPS のオリジンを設定してください。ポートは任意です。認証情報、サブディレクトリ、クエリ、フラグメントは含めません。

公開リソースへの `GET` と `HEAD` にリダイレクトせず応答するようにします。Release 版にはミラー機能が含まれず、引き続き R2 と GitHub を使用します。

[ソースコードとリポジトリ](/jp/development/repositories) · [インストーラー](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Deployment) · [技術スタックと謝辞](/jp/development/credits) · [インストールと更新](/jp/quick-start)
