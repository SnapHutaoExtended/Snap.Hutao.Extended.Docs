---
title: "トラブルシューティング"
description: "ビルド、読み込み、スレッド、リソースの問題を診断します。最初の具体的なエラーから調べ、修正後に対応するテストを再実行します。"
order: 19
---

# トラブルシューティング

ビルド、読み込み、スレッド、リソースの問題を診断します。最初の具体的なエラーから調べ、修正後に対応するテストを再実行します。

## 概要

### MSB3073 / MIDL

最初の Exec エラーを確認し、Windows SDK、cl.exe、復元された WinMD、project.assets.json を調べます。

### NU1507

実際のパッケージ ソースに packageSourceMapping を設定します。

### CsWinRT1028 / 1034

ABI に公開する実装型を partial にし、動的 WinRT キャストに DynamicWindowsRuntimeCast を使用します。

### C3779

Controls.Primitives の ButtonBase など、メンバーを定義する投影を include または import します。

### 0x8001010E / RPC_E_WRONG_THREAD

UI スレッドで `CaptureDispatcher()`（C++ は `context.Dispatcher()`）を取得してからバックグラウンド処理を開始します。ワーカーで通常のデータを処理し、`InvokeAsync` で UI コールバックを実行します。C# の WinUI 非同期イベントでは UI スレッドから `RunOnUiAsync` を呼び出して同期コンテキストを設定します。ホストと Native AOT プラグインは別々のマネージド ランタイムと同期コンテキストを持ちます。

### DLL load / export

C# Native AOT 発行または C++ x64 ビルドを使用し、ネイティブ PE、HutaoPluginCreate エクスポート、依存 DLL を確認します。

### XAML / PRI

DLL と PRI のベース名、metadataProvider 名、コンポーネント URI、XBF EmbeddedData を確認します。

### Binding

C# AOT の `{Binding}` は生成された ICustomPropertyProvider で ViewModel のプロパティにアクセスします。partial ViewModel に `[WinRT.GeneratedBindableCustomProperty]` を付与し、INotifyPropertyChanged を実装します。x:Bind はコンパイル時にコードを生成します。素材の絶対パスには PackageDirectory、コンパイル済みリソースにはコンポーネント URI を使用します。

### ゲーム追加ライブラリが読み込まれない

まず、パッケージが SDK 2 のネイティブ プラグインであり、承認済みで有効（アクティブ）になっていることを確認します。次に、マニフェストに `game-libraries` と `gameLibraries` の両方が含まれ、ライブラリ ファイルがトップレベルの `inject/*.dll` に一意に配置されていることを確認します。続いて起動経路を確認します。ゲームは、バージョン要件を満たす胡桃を使って起動されている必要があります。また、ローカルの通常注入のマスター スイッチがオンで、胡桃クラウド アカウントが登録済みかつログイン済みである必要があります。サーバー ポリシーが全体有効、または現在の端末が許可リストに登録されている必要もあります。現在のゲーム バージョンに対応する成果物があり、プロトコルが有効であることも確認してください。オフラインの場合、サーバーに到達できない場合、端末が許可されていない場合、認可が取り消されている場合、またはリース、成果物ハッシュ、Authenticode のいずれかの検証に失敗した場合は、ホストは通常起動にフォールバックし、追加ライブラリはゲームに読み込まれません。PrototypeHost はこの経路を実行しないため、正式ホストでホスト ログとプラグイン状態を確認してください。

ホストは、マニフェストで明示的に宣言され、ハッシュが一致するライブラリだけを読み込みます。`inject/` ディレクトリに DLL があるだけで自動的に注入されることはありません。ファイルがサブディレクトリに置かれていないか、エントリ数が 16 個を超えていないか、マネージド アセンブリが使われていないかを確認してください。

### プライベート依存関係の DLL 競合

管理用エントリ DLL と同じディレクトリにあるトップレベルの `*.dll` は、プラグインのプライベート依存関係としてホストによって予約され、ハッシュも照合されます。他のプラグインが同じ名前の DLL を既に常駐させている場合、またはプロセスに同じ名前でパスやハッシュが異なるモジュールが読み込まれている場合、ホストは競合を報告します。プライベートなネイティブ依存関係を競合しないファイル名に変更し、インポート テーブルも合わせて更新してから再パッケージ化してください。システム DLL や、ホストに既に存在する Windows App SDK コンポーネントをパッケージにコピーしないでください。

## 例


```powershell
dotnet publish .\samples\CSharpAot\TestPlugin.Aot.csproj -c Release -p:Platform=x64 -p:PublishProfile=NativeAot -tl:off -v:normal
```


## ソース コード

- [`build`](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/tree/main/src/Snap.Hutao.Extended.Plugin.SDK/build)
- [`samples/CppCompiled`](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/tree/main/src/Snap.Hutao.Extended.Plugin.SDK/samples/CppCompiled)

## 関連項目

- [API リファレンス](./PluginSDK2-API.md)
- [XAML ページを開発する](./PluginSDK2-Xaml.md)
- [プラグインをビルドしてテストする](./PluginSDK2-Testing.md)
