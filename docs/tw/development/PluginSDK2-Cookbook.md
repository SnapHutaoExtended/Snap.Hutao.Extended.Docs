---
title: "新增外掛程式功能"
description: "擴充範本外掛程式，新增計數器設定、導覽項目、命令和通知。每項功能皆透過資訊清單中的功能宣告與 SDK 介面對應。"
order: 12
---

# 新增外掛程式功能

擴充範本外掛程式，新增計數器設定、導覽項目、命令和通知。每項功能皆透過資訊清單中的功能宣告與 SDK 介面對應。

## 概觀

| 功能 | WinRT | C# |
| --- | --- | --- |
| `settings` | `IPluginSettings` | `Context.Settings` |
| `notifications` | `IPluginNotifications` | `Context.Notify` |
| `navigation` | `IPluginContributions.RegisterView / RegisterNavigationItem` | `Context.RegisterView / RegisterNavigationItem` |
| `commands` | `IPluginContributions.RegisterCommand` | `Context.RegisterCommand` |
| `dialogs` | `IPluginDialogs` | `Context.ShowMessageAsync` |
| `xaml` | `IPluginUi` | `Context.LoadXaml / ParseXaml` |
| `game-path` | `IHutaoGamePathService` | `Context.GamePath` |
| `game-libraries` | `manifest.gameLibraries` | `manifest.gameLibraries` |

## 步驟

在範本資訊清單保留其他欄位，將 capabilities 設為下列陣列。`navigation` 對應頁面及功能表，`commands` 對應管理頁命令，`settings` 對應持續性設定。
```json
["navigation", "settings", "commands", "notifications", "dialogs"]
```

在 C# 範本 `Plugin.cs` 保留 `Exports`、using 和命名空間，將 `MyPlugin` 類別替換為下列實作。設定名稱在外掛程式內唯一；`SetValueAsync` 完成時更新持續性值與快取並通知訂閱者。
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

執行 Increment，頁面計數器隨設定變更更新；關閉頁面時 `PluginView` 釋放訂閱。Reset 命令等待對話方塊結果，使用者選擇 Primary 時還原預設值。C++ 在 `OnLoad` 呼叫 `RegisterInt32`，在 `OnEnable` 註冊 `IPluginCommand` 和 `IPluginViewFactory`，保存 `IPluginRegistration` 並於 `OnDisable` 撤銷。

## 範例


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

## 遊戲附加程式庫

`game-libraries` 並非透過 `IPluginContext` 的載入函式啟用，而是結合資訊清單宣告與主機授權啟動流程的機制。保留原外掛程式的管理入口與主機頁面時，一般功能不需要宣告此項目。若外掛程式確實需要讓原生程式庫隨遊戲處理程序執行，請在資訊清單新增功能與明確路徑：

```json
"capabilities": ["settings", "game-libraries"],
"gameLibraries": ["inject/MyGameHelper.dll"]
```

暫存目錄會將該檔案放在頂層 `inject/`。程式庫必須是原生 x64 DLL，路徑唯一，資訊清單須列出 1–16 個；額外檔案、子目錄中的 DLL 或未宣告的 `inject/` 內容，都不會納入載入清單。外掛程式的管理用 DLL 可透過自己的設定、檔案與處理程序記憶體準備執行資料；目前 SDK 提供給外掛程式的介面，並未提供將模組任意載入遊戲處理程序或建立遠端執行緒的呼叫。

主機只會對已核准、已啟用且使用中的外掛程式套用這項宣告，並在使用者透過胡桃啟動遊戲、開啟一般注入且通過伺服器授權時，先載入經驗證的 Island，再載入宣告的遊戲附加程式庫。若為一般啟動、離線、未登入、未取得伺服器授權，或授權的版本／裝置條件不符，遊戲會以一般方式啟動，附加程式庫不會載入。資訊清單欄位請參閱[外掛程式套件格式](./PluginSDK2-Packages.md)，完整驗收邊界請參閱[外掛程式架構](./PluginSDK2-Architecture.md)。

設定支援 `Int32`、`Boolean`、`String`。於 OnLoad 註冊；於使用中工作階段寫入與重設。設定儲存於 `Plugins/<id>/<name>.json`，名稱不區分大小寫，型別相符時沿用既有值。每個外掛程式最多 128 個設定、32 個觀察者、16 個檢視、16 個導覽項目、64 個命令。

`IHutaoGamePathService.LocateAsync()` 需要 `game-path` 功能和使用中 UI 工作階段。回傳定位路徑；空字串表示未找到。呼叫可能更新主機路徑設定。C# 使用強型別 `Context.GamePath`，C++ 依 IID 查詢及轉換。未知或目前無法使用的服務回傳 null。PrototypeHost 提供測試路徑，正式應用程式使用實際服務。

## 原始碼

- [`samples/CSharpAot`](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/tree/main/src/Snap.Hutao.Extended.Plugin.SDK/samples/CSharpAot)
- [`samples/CppCore`](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/tree/main/src/Snap.Hutao.Extended.Plugin.SDK/samples/CppCore)

## 另請參閱

- [API 參考](./PluginSDK2-API.md)
- [外掛程式套件格式](./PluginSDK2-Packages.md)
- [開發 XAML 頁面](./PluginSDK2-Xaml.md)
