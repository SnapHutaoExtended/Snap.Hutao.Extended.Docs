---
title: "Migrate from SDK 1.x"
description: "SDK 2.0 replaces the SDK 1.x managed assembly loading model with native DLLs and WinRT contracts. Use a new template to migrate business logic, resources, and plugin data."
order: 16
---

# Migrate from SDK 1.x

SDK 2.0 replaces the SDK 1.x managed assembly loading model with native DLLs and WinRT contracts. Use a new template to migrate business logic, resources, and plugin data.

## Steps

Create an SDK 2.0 template project and preserve the plugin ID, setting names, and setting types. Copy business logic and resources, then replace host calls using this mapping. Publish C# as a Native AOT shared library (`NativeLib=Shared`); C++ produces a DLL through its linker.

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
| `inject/` | `manifest.gameLibraries + game-libraries`; top-level `inject/*.dll` only; loads only when the production host authorizes ordinary injection |
| `C# dynamic scripts` | `Native AOT / C++ plugin` |
| `ALC unload` | `Disable + restart` |

The SDK 2 host accepts only native x64 manifests with `schemaVersion: 2`. Legacy packages that lack SDK 2 metadata or declare `schemaVersion: 1` are rejected as SDK 1.x packages with `LegacyPluginPackageException` and must be repacked from the new template. Files left in the original `inject/` directory are not loaded automatically just because the directory exists: each file must be explicitly declared in `gameLibraries`, and you should review the list of declared game add-on libraries shown in the host's trust prompt.


## Examples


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

Before replacing the old package, uninstall the old plugin and retain `Plugins/<id>`. Install the new package with the same ID, check settings, pages, commands, and notifications, then test disable, re-enable, and restart. Redesign features using host internals around public contracts; see the host services guide to add a service.

## Source

- [`templates/CSharpPlugin`](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/tree/main/src/Snap.Hutao.Extended.Plugin.SDK/templates/CSharpPlugin)
- [`templates/CppPlugin`](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/tree/main/src/Snap.Hutao.Extended.Plugin.SDK/templates/CppPlugin)

## See also

- [Create your first plugin](./PluginSDK2-GettingStarted.md)
- [Add plugin features](./PluginSDK2-Cookbook.md)
- [Plugin package format](./PluginSDK2-Packages.md)
