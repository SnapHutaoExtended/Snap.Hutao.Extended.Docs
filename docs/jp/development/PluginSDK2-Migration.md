---
title: "SDK 1.x から移行する"
description: "SDK 2.0 では SDK 1.x のマネージド アセンブリ読み込みモデルからネイティブ DLL と WinRT コントラクトへ移行します。新しいテンプレートに処理、リソース、データを移行します。"
order: 16
---

# SDK 1.x から移行する

SDK 2.0 では SDK 1.x のマネージド アセンブリ読み込みモデルからネイティブ DLL と WinRT コントラクトへ移行します。新しいテンプレートに処理、リソース、データを移行します。

## 手順

SDK 2.0 テンプレートでプロジェクトを作成し、ID、設定名、設定の型を保持します。処理とリソースをコピーし、ホスト呼び出しを表のとおり移行します。C# は Native AOT (`NativeLib=Shared`)、C++ はリンカーで DLL を生成します。

| SDK 1.x | SDK 2.0 |
| --- | --- |
| `PluginMain / AssemblyLoadContext` | `HutaoPluginCreate + IHutaoPlugin` |
| `ProjectReference / IServiceProvider` | `SDK projection / IPluginContext.GetService` |
| `GenerateHutaoPlugin` | `Build / NativeAot Publish + Pack-Plugin.ps1` |
| `PluginSetting<T> / IPluginService` | `Context.Settings.Register + PluginSetting<T>` |
| `MainView / NavigationViewItem / Harmony` | `RegisterView + RegisterNavigationItem` |
| `PluginScopedPage / .hxaml` | `PluginView / .xaml / LoadXaml` |
| `IMessenger / InfoBarMessage` | `Context.Notify` |
| `ITaskContext` | `CaptureDispatcher / InvokeAsync / RunOnUiAsync` |
| `inject/` | `manifest.gameLibraries + game-libraries`。トップレベルの `inject/*.dll` のみを明示し、正式ホストで通常注入が認可された後に読み込みます。 |
| `C# dynamic scripts` | `Native AOT / C++ plugin` |
| `ALC unload` | `Disable + restart` |

SDK 2 ホストは、`schemaVersion: 2` を持つネイティブ x64 マニフェストだけを受け入れます。`schemaVersion` メタデータがない旧パッケージや、値が `1` の旧パッケージを SDK 1.x パッケージとみなし、`LegacyPluginPackageException` で拒否して有効化しません。新しいテンプレートで再パッケージ化する必要があります。元の `inject/` 内のファイルも、ディレクトリが存在するだけでは自動的に読み込まれません。`gameLibraries` に明示的に宣言して再パッケージ化し、ホストのインストール時に表示されるゲーム追加ライブラリ一覧を確認する必要があります。


## 例


```csharp
private PluginSetting<int> counter = null!;

public override void OnLoad(PluginContext context)
{
    counter = context.Settings.Register("Counter", 0, "Counter setting");
}

public override void OnEnable()
{
    Context.RegisterCommand("increment", "Increment", async () =>
    {
        await counter.SetValueAsync(counter.Value + 1);
        Context.Notify(NotificationKind.Success, "Counter updated");
    });
}
```

旧プラグインをアンインストールし、`Plugins/<id>` を保持します。同じ ID の新パッケージをインストールして設定、ページ、コマンド、通知を確認し、無効化、再有効化、再起動をテストします。ホスト内部実装を使う機能は公開コントラクトで再設計します。サービス追加はホスト サービス ガイドを参照してください。

## ソース コード

- [`templates/CSharpPlugin`](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/tree/main/src/Snap.Hutao.Extended.Plugin.SDK/templates/CSharpPlugin)
- [`templates/CppPlugin`](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/tree/main/src/Snap.Hutao.Extended.Plugin.SDK/templates/CppPlugin)

## 関連項目

- [最初のプラグインを作成する](./PluginSDK2-GettingStarted.md)
- [プラグインに機能を追加する](./PluginSDK2-Cookbook.md)
- [プラグイン パッケージ形式](./PluginSDK2-Packages.md)
