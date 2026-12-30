---
title: "Troubleshoot plugins"
description: "Diagnose build, loading, threading, and resource issues. Start with the first specific error and rerun the corresponding test after applying a fix."
order: 19
---

# Troubleshoot plugins

Diagnose build, loading, threading, and resource issues. Start with the first specific error and rerun the corresponding test after applying a fix.

## Overview

### MSB3073 / MIDL

Inspect the first Exec error; check Windows SDK, cl.exe, restored WinMD files, and project.assets.json.

### NU1507

Configure packageSourceMapping for the actual package sources.

### CsWinRT1028 / 1034

Use partial on ABI-exposed implementation types and DynamicWindowsRuntimeCast for dynamic WinRT casts.

### C3779

Include or import the projection defining the member, such as ButtonBase in Controls.Primitives.

### 0x8001010E / RPC_E_WRONG_THREAD

Capture `CaptureDispatcher()` (C++: `context.Dispatcher()`) on the UI thread before starting background work. Process ordinary data on the worker and execute UI callbacks with `InvokeAsync`. For C# WinUI asynchronous events, enter `RunOnUiAsync` on the UI thread to install the plugin runtime's synchronization context. The host and a Native AOT plugin have separate managed runtimes and synchronization contexts.

### DLL load / export

Use C# Native AOT publish or C++ x64 build; inspect the native PE, HutaoPluginCreate export, and dependency DLLs.

### XAML / PRI

Check the DLL/PRI base name, metadataProvider name, component URI, and XBF EmbeddedData.

### Binding

In C# AOT, `{Binding}` uses generated ICustomPropertyProvider metadata to access ViewModel properties. Declare a partial ViewModel, add `[WinRT.GeneratedBindableCustomProperty]`, and implement INotifyPropertyChanged for updates. x:Bind generates access code at compile time. Use PackageDirectory to form absolute paths for packaged assets and the component URI for compiled resources.

### Game add-on libraries do not load

First confirm that the package is an SDK 2 native plugin, is approved, enabled, and active, declares both `game-libraries` and `gameLibraries` in its manifest, and places its libraries as unique top-level `inject/*.dll` files. Then check the launch chain: the game must be launched through a version-compatible production Snap Hutao, the local ordinary injection master switch must be on, a registered Hutao Cloud account must be signed in, server policy must allow injection globally or approve the current device, and a matching artifact must exist for the current game version with a valid protocol. If any condition above is not met, including when offline, when the server is unreachable, when the device is not approved, when authorization is revoked, or when the lease, artifact hash, or Authenticode check fails, the host falls back to a normal launch and no add-on library enters the game. PrototypeHost does not run this pipeline; check host logs and plugin status in a production host.

The host loads only libraries explicitly declared in the manifest whose hashes match. The presence of a DLL under `inject/` does not cause automatic injection. Check whether files were placed in subdirectories by mistake, whether there are more than 16 entries, or whether a managed assembly was supplied instead of a native DLL.

### Private dependency DLL conflicts

Top-level `*.dll` files beside a plugin's entry DLL are reserved together with it as private plugin dependencies, and their hashes are checked. If a DLL with the same name is already resident from another plugin, or the process has loaded a module with the same name but a different path or hash, the host reports a conflict. Rename the private native dependency to a non-conflicting file name, update its import table to match, and repack the plugin. Do not copy system DLLs or Windows App SDK components already present in the host into the package.

## Examples


```powershell
dotnet publish .\samples\CSharpAot\TestPlugin.Aot.csproj -c Release -p:Platform=x64 -p:PublishProfile=NativeAot -tl:off -v:normal
```


## Source

- [`build`](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/tree/main/src/Snap.Hutao.Extended.Plugin.SDK/build)
- [`samples/CppCompiled`](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/tree/main/src/Snap.Hutao.Extended.Plugin.SDK/samples/CppCompiled)

## See also

- [API reference](./PluginSDK2-API.md)
- [Develop XAML pages](./PluginSDK2-Xaml.md)
- [Build and test plugins](./PluginSDK2-Testing.md)
