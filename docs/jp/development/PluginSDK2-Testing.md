---
title: "プラグインをビルドしてテストする"
description: "PrototypeHost で ABI 呼び出し、ページ、ライフサイクルを確認し、Snap Hutao Extended で実際のサービスと UI 統合をテストします。"
order: 18
---

# プラグインをビルドしてテストする

PrototypeHost で ABI 呼び出し、ページ、ライフサイクルを確認し、Snap Hutao Extended で実際のサービスと UI 統合をテストします。

## 手順

SDK ルートで `Snap.Hutao.Extended.Plugin.SDK.slnx` を開き、Debug | x64 を選択してビルドします。Samples/TestPlugin.Aot を NativeAot で発行し、以下を実行します。PrototypeHost をスタートアップに設定し、F5 でサンプル パッケージを選び、Inspect and load を実行します。
```powershell
pwsh -File .\build\Pack-Samples.ps1 -Configuration Debug
```

CSharpAot、CppCore、CppCompiled について次のケースを実行します。PrototypeHost を JitRelease と NativeAot で発行し、本体の通常 .NET 版と Native AOT 版で確認します。

| メンバー | 説明 |
| --- | --- |
| Load / enable | 信頼確認後にナビゲーションとコマンドが表示され、成功ログが出ます。 |
| Views | 開く、閉じる、再度開く。ビューと共にイベント購読を解除します。 |
| Settings | 読み書き、リセット、変更監視、再起動後の永続値を確認。 |
| Commands / ABI | コマンド、ダイアログの承認・キャンセル、通知とディスパッチを確認。 |
| Disable / uninstall | 拡張が消え、再有効化で復元され、アンインストールでデータを保持。 |
| Update / rollback | 同じ ID の上位版をステージ、再起動、適用、有効化。ロールバックとダイジェストを検証。 |
| Game path | PrototypeHost は fixture、本体は実際のパスまたは空文字列を返します。 |
| Game libraries | PrototypeHost はゲーム追加ライブラリを読み込みません。通常注入の認可条件を満たす正式ホストで、宣言したライブラリが読み込まれ、ゲーム内で動作することを検証します。 |

### PrototypeHost の境界

PrototypeHost は、ホスト プロセス内の SDK 2 コントラクト、ビュー、ライフサイクルを短時間で確認するためのものです。通常ゲーム注入は実行せず、`gameLibraries` の起動と読み込みの経路も持ちません。ゲーム追加ライブラリを扱うプラグインは正式な Snap.Hutao.Extended で検証する必要があり、プラグインの認可、Island、マニフェストに記載した追加ライブラリのすべてが検証に通らなければなりません。

PrototypeHost はホスト バージョン `1.0.0` でテスト パッケージを有効化します。より高い `minHostVersion` を宣言する正式プラグインは、このテスト ホストのバージョン チェックによってブロックされます。これは PrototypeHost の制限であり、正式パッケージの互換性要件を引き下げる理由にはなりません。完全なホスト サービスが必要な場合は、対応するバージョンの正式アプリでテストしてください。


## 例


```powershell
dotnet build .\samples\CSharpAot\TestPlugin.Aot.csproj -c Release -p:Platform=x64 -p:PublishAot=false -p:SelfContained=false -o .\artifacts\managed-fixture
pwsh -File .\build\Test-Packaging.ps1 -ManagedDll .\artifacts\managed-fixture\TestPlugin.Aot.dll
```


## ソース コード

- [`tests/PrototypeHost`](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/tree/main/src/Snap.Hutao.Extended.Plugin.SDK/tests/PrototypeHost)
- [`build`](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/tree/main/src/Snap.Hutao.Extended.Plugin.SDK/build)

## 関連項目

- [最初のプラグインを作成する](./PluginSDK2-GettingStarted.md)
- [プラグイン パッケージ形式](./PluginSDK2-Packages.md)
- [トラブルシューティング](./PluginSDK2-EngineeringNotes.md)
