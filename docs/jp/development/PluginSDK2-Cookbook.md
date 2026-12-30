---
title: "プラグインに機能を追加する"
description: "テンプレートにカウンター設定、ナビゲーション項目、コマンド、通知を追加します。マニフェストの機能宣言がホスト API に対応します。"
order: 12
---

# プラグインに機能を追加する

テンプレートにカウンター設定、ナビゲーション項目、コマンド、通知を追加します。マニフェストの機能宣言がホスト API に対応します。

## 概要

| 機能 | WinRT | C# |
| --- | --- | --- |
| `settings` | `IPluginSettings` | `Context.Settings` |
| `notifications` | `IPluginNotifications` | `Context.Notify` |
| `navigation` | `IPluginContributions.RegisterView / RegisterNavigationItem` | `Context.RegisterView / RegisterNavigationItem` |
| `commands` | `IPluginContributions.RegisterCommand` | `Context.RegisterCommand` |
| `dialogs` | `IPluginDialogs` | `Context.ShowMessageAsync` |
| `xaml` | `IPluginUi` | `Context.LoadXaml / ParseXaml` |
| `game-path` | `IHutaoGamePathService` | `Context.GamePath` |
| `game-libraries` | `manifest.gameLibraries` | `manifest.gameLibraries` |

## 手順

テンプレートの残りのフィールドを保持し、capabilities を次の配列に設定します。`navigation` はページとメニュー、`commands` は管理ページのコマンド、`settings` は永続設定に対応します。
```json
["navigation", "settings", "commands", "notifications", "dialogs"]
```

C# テンプレートの `Plugin.cs` で `Exports`、using、名前空間を保持し、`MyPlugin` クラスを置き換えます。設定名はプラグイン内で一意です。SetValueAsync の完了時に永続値とキャッシュを更新して購読者に通知します。
```csharp
public sealed class MyPlugin : HutaoPlugin
{
    private PluginSetting<int> counter = null!;

    public override void OnLoad(PluginContext context)
    {
        counter = context.Settings.Register("Counter", 0, "Number of clicks");
    }

    public override void OnEnable()
    {
        Context.RegisterView("counter", CreateView);
        Context.RegisterNavigationItem("counter-nav", "Counter", "\uE74C", "counter");
        Context.RegisterCommand("increment", "Increment", async () =>
        {
            await counter.SetValueAsync(counter.Value + 1);
            Context.Notify(NotificationKind.Success, "Counter updated");
        });
        Context.RegisterCommand("reset", "Reset", async () =>
        {
            if (await Context.ShowMessageAsync("Counter", "Reset to zero?") == DialogResult.Primary)
            {
                await counter.ResetAsync();
            }
        });
    }

    private PluginView CreateView()
    {
        PluginPage page = new();
        void Refresh() => page.ActionButton.Content = counter.Value.ToString();
        Refresh();
        IDisposable subscription = counter.Subscribe(Refresh);
        return new(page, subscription.Dispose);
    }
}
```

Increment を実行してページのカウンターを更新します。ページを閉じる際に PluginView が購読を解除します。Reset は Primary が選択された場合に既定値を復元します。C++ では OnLoad で RegisterInt32、OnEnable で IPluginCommand と IPluginViewFactory を登録し、IPluginRegistration を保持して OnDisable で解除します。

## 例


```cpp
void OnLoad(IPluginContext const& value)
{
    context = value;
    context.Settings().RegisterInt32(L"Counter", 0, L"Number of clicks");
}

void OnEnable()
{
    auto contributions = context.Contributions();
    viewRegistration = contributions.RegisterView(L"counter", get_strong().as<IPluginViewFactory>());
    navigationRegistration = contributions.RegisterNavigationItem(L"counter-nav", L"Counter", L"\uE74C", L"counter");
}
```

## ゲーム追加ライブラリ

`game-libraries` は `IPluginContext` の読み込み関数で有効化するものではなく、マニフェストでの宣言とホストの認可付き起動経路を組み合わせて実現します。プラグイン管理用の既存のエントリとホストのページを使う場合、通常の機能のためにこれを宣言する必要はありません。プラグインがゲーム プロセス内で実行するネイティブ ライブラリを必要とする場合は、マニフェストに機能と明示的なパスを追加します。

```json
"capabilities": ["settings", "game-libraries"],
"gameLibraries": ["inject/MyGameHelper.dll"]
```

ステージング ディレクトリでは、このファイルをトップレベルの `inject/` に置きます。ライブラリはネイティブ x64 DLL で、パスは一意である必要があり、マニフェストに列挙できるのは最大 16 個です。追加のファイル、サブディレクトリ内の DLL、宣言されていない `inject/` の内容は読み込み対象に含まれません。管理側の DLL は、独自の設定、ファイル、プロセス メモリを通じて実行データを準備できます。現在の SDK がプラグインに公開するインターフェイスには、ゲーム プロセスへ任意にモジュールを読み込んだり、リモート スレッドを作成したりする呼び出しはありません。

ホストは、承認済みで有効かつアクティブなプラグインにだけ宣言を適用します。ユーザーが胡桃を使ってゲームを起動し、通常注入を有効にしてサーバー認可を通過した場合は、検証済みの Island を読み込んでから、宣言されたゲーム追加ライブラリを読み込みます。通常起動、オフライン、未ログイン、サーバーの認可がない、または認可されたバージョンや端末の条件を満たさない場合は、ゲームは通常どおり起動し、追加ライブラリは読み込まれません。マニフェスト フィールドについては[プラグイン パッケージ形式](./PluginSDK2-Packages.md)を、受け入れテストの全範囲については[プラグインのアーキテクチャ](./PluginSDK2-Architecture.md)を参照してください。

設定は Int32、Boolean、String をサポートします。OnLoad で登録し、アクティブ セッションで書き込み・リセットします。`Plugins/<id>/<name>.json` に保存され、名前は大文字小文字を区別せず、型が一致する既存値を再利用します。上限は設定 128、オブザーバー 32、ビュー 16、ナビゲーション項目 16、コマンド 64 です。

IHutaoGamePathService.LocateAsync は game-path とアクティブな UI セッションを必要とします。検出されたパスを返し、空文字列は未検出を示します。ホストのパス設定が更新される場合があります。C# は Context.GamePath、C++ は IID による取得とキャストを使用します。不明または利用できないサービスは null を返します。PrototypeHost はテスト用パス、本体は実際のサービスを使用します。

## ソース コード

- [`samples/CSharpAot`](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/tree/main/src/Snap.Hutao.Extended.Plugin.SDK/samples/CSharpAot)
- [`samples/CppCore`](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/tree/main/src/Snap.Hutao.Extended.Plugin.SDK/samples/CppCore)

## 関連項目

- [API リファレンス](./PluginSDK2-API.md)
- [プラグイン パッケージ形式](./PluginSDK2-Packages.md)
- [XAML ページを開発する](./PluginSDK2-Xaml.md)
