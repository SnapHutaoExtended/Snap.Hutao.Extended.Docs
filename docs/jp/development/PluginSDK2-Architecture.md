---
title: "プラグインのアーキテクチャ"
description: "SDK 2.0 はホストとプラグインの間のアプリケーション バイナリ インターフェイス (ABI) に Windows Runtime (WinRT) を使用します。C# Native AOT と C++/WinRT はコントラクトとパッケージ形式を共有します。"
order: 11
---

# プラグインのアーキテクチャ

SDK 2.0 はホストとプラグインの間のアプリケーション バイナリ インターフェイス (ABI) に Windows Runtime (WinRT) を使用します。C# Native AOT と C++/WinRT はコントラクトとパッケージ形式を共有します。

## 概要

MIDL は `HutaoPlugin.idl` を `Contracts.winmd` にコンパイルし、CsWinRT Authoring は `Services.winmd` を生成します。WinMD はインターフェイス、パラメーター、型のメタデータです。CsWinRT は C# 投影を、C++/WinRT はヘッダーやモジュールを生成します。Native AOT は C# をネイティブ DLL に事前コンパイルします。ホストは `LoadLibraryExW` と `HutaoPluginCreate` で `IHutaoPlugin` を取得します。
```text
HutaoPlugin.idl → MIDL → Contracts.winmd
C# Authoring → Services.winmd
         ↓
CsWinRT / C++/WinRT → native DLL → PluginPack → .hutao
         ↓
Host → HutaoPluginCreate → IHutaoPlugin → IPluginContext
```

## ライフサイクル

| メンバー | 説明 |
| --- | --- |
| `OnLoad(context)` | コンテキストの取得、既定設定と初期拡張の登録。 |
| `OnInstall()` | 新しいパッケージ ハッシュの初回インストールで実行。冪等な処理でデータを初期化します。 |
| `OnEnable()` | ビュー、ナビゲーション、コマンドを登録し、成功後に公開します。 |
| `OnDisable()` | 拡張の解除、イベント購読の解除、処理のキャンセル、セッション オブジェクトの解放。 |
| `OnUninstall()` | アクティブ インスタンスのアンインストール時に OnDisable 後に実行し、既定でユーザー データを保持します。 |

ホストは UI シングルスレッド アパートメント (STA) でライフサイクルを実行します。OnLoad の成功後に必要に応じて OnInstall、続いて OnEnable を呼び出します。無効化で拡張を解除し、DLL はプロセス終了までマップされたままです。無効なパッケージのアンインストールではファイルを削除します。ナビゲーション時にビューを生成し、離れる際に OnClosing を呼び出してツリーを切り離します。

## ゲーム追加ライブラリと読み込み境界

プラグイン本体は Snap.Hutao.Extended プロセス内で実行されるネイティブ DLL であり、ホストが `HutaoPluginCreate` とライフサイクル メソッドを直接呼び出します。`IPluginContext` はホスト プロセス内の機能と UI を対象としています。ゲーム内のネイティブ拡張はマニフェストの `gameLibraries` で宣言し、別途配布します。`OnEnable` を経てゲームに直接読み込まれることはありません。

ゲーム プロセス内で実行する必要がある追加ライブラリは、パッケージのトップレベルにある `inject/*.dll` に配置し、その数を 1–16 個とします。マニフェストには `game-libraries` 機能と `gameLibraries` リストを同時に宣言する必要があります。パスは一意で、明示的に宣言されている必要があります。パッケージ化とインストール時の検証では、これらのファイルがマニフェストに含まれ、ネイティブ x64 DLL であり、ハッシュが一致することが確認されます。実行時にディレクトリをスキャンして未宣言のファイルを追加することはありません。

ホストは、承認済みで有効かつアクティブなプラグイン セッションにある宣言済みの追加ライブラリだけを対象にします。実際の読み込みは、ユーザーが胡桃を使ってゲームを起動し、ローカルの通常注入を有効にしてサーバーのリアルタイム認可を得た後にのみ行われます。ホストはまず注入リースを検証し、成果物をダウンロードして検証し、Authenticode 署名付きの Island を読み込みます。そのうえで、ゲームのメイン スレッドを再開する前に、これらのゲーム追加ライブラリを読み込みます。通常起動、オフライン、未ログイン、サーバー ポリシーが現在のアカウントまたは端末を許可していない場合、ゲーム バージョンに対応する成果物がない場合、プロトコルの有効期限が切れている場合、認可が取り消された場合、または成果物の検証に失敗した場合は、ゲームは通常どおり実行され、追加ライブラリは読み込まれません。

PrototypeHost はホスト プロセス内の ABI、ページ、ライフサイクルだけを検証し、通常ゲーム注入を実行せず、`gameLibraries` も読み込みません。ゲーム追加ライブラリを含むプラグインは、上記の認可条件を満たす正式ホストで受け入れテストを行う必要があります。

## 解説

UI スレッドで `CaptureDispatcher()`（C++ は `context.Dispatcher()`）を取得してからバックグラウンド処理を開始します。ワーカーで通常のデータを処理し、`InvokeAsync` で UI コールバックを実行します。C# の WinUI 非同期イベントでは UI スレッドから `RunOnUiAsync` を呼び出して同期コンテキストを設定します。ホストと Native AOT プラグインは別々のマネージド ランタイムと同期コンテキストを持ちます。

プラグインはホスト プロセスの権限でネイティブ コードを実行します。機能宣言は SDK サービスの認可に、ダイジェストは整合性検証に使用されます。信頼できる発行元のパッケージを使用してください。`PackageDirectory` からリソースを読み、`DataDirectory` に永続データを保存します。

## ソース コード

- [`contracts/HutaoPlugin.idl`](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/blob/main/src/Snap.Hutao.Extended.Plugin.SDK/contracts/HutaoPlugin.idl)
- [`libraries/Snap.Hutao.Extended.Plugin.SDK/HutaoPlugin.cs`](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/blob/main/src/Snap.Hutao.Extended.Plugin.SDK/libraries/Snap.Hutao.Extended.Plugin.SDK/HutaoPlugin.cs)

## 関連項目

- [API リファレンス](./PluginSDK2-API.md)
- [プラグイン パッケージ形式](./PluginSDK2-Packages.md)
- [ホスト サービスを定義する](./PluginSDK2-Authoring.md)
