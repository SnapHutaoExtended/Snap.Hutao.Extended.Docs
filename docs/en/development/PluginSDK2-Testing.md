---
title: "Build and test plugins"
description: "Use PrototypeHost to verify ABI calls, pages, and lifecycle, then test real services and UI integration in Snap Hutao Extended."
order: 18
---

# Build and test plugins

Use PrototypeHost to verify ABI calls, pages, and lifecycle, then test real services and UI integration in Snap Hutao Extended.

## Steps

Open `Snap.Hutao.Extended.Plugin.SDK.slnx` from the SDK root, select Debug | x64, and build the solution. Publish Samples/TestPlugin.Aot using the NativeAot profile, then run the packaging command below. Set PrototypeHost as startup project, press F5, select a sample package, and choose Inspect and load.
```powershell
pwsh -File .\build\Pack-Samples.ps1 -Configuration Debug
```

Run the following cases for CSharpAot, CppCore, and CppCompiled. Publish PrototypeHost with JitRelease and NativeAot, and test both regular .NET and Native AOT application builds.

| Member | Description |
| --- | --- |
| Load / enable | Navigation and commands appear after trust; success is logged. |
| Views | Open, close, and reopen; event subscriptions are released with the view. |
| Settings | Read, write, reset, observe updates, and read persisted values after restart. |
| Commands / ABI | Execute commands, accept or cancel dialogs, verify notifications and dispatch. |
| Disable / uninstall | Contributions disappear, return on re-enable; uninstall retains user data. |
| Update / rollback | Stage a higher version with same ID, restart, apply, enable; test rollback and digests. |
| Game path | PrototypeHost returns its fixture; the application returns a real path or empty string. |
| Game libraries | PrototypeHost does not load game add-on libraries. In a production host that meets the conditions for authorized ordinary injection, verify that declared libraries load and behave correctly in the game. |

### PrototypeHost boundaries

PrototypeHost is for quickly validating SDK 2 contracts, views, and lifecycle inside the host process. It does not perform ordinary game injection and has no startup or loading pipeline for `gameLibraries`. Plugins that involve game add-on libraries must be validated in production Snap Hutao Extended, and plugin authorization, Island, and the add-on libraries declared in the manifest must all pass validation.

PrototypeHost activates test packages with host version `1.0.0`. Production plugins that declare a higher `minHostVersion` are blocked by the test host's version check. This is a limitation of PrototypeHost, not a reason to lower the compatibility requirements of production packages. When you need the full set of host services, test with the corresponding version of the production app.


## Examples


```powershell
dotnet build .\samples\CSharpAot\TestPlugin.Aot.csproj -c Release -p:Platform=x64 -p:PublishAot=false -p:SelfContained=false -o .\artifacts\managed-fixture
pwsh -File .\build\Test-Packaging.ps1 -ManagedDll .\artifacts\managed-fixture\TestPlugin.Aot.dll
```


## Source

- [`tests/PrototypeHost`](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/tree/main/src/Snap.Hutao.Extended.Plugin.SDK/tests/PrototypeHost)
- [`build`](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/tree/main/src/Snap.Hutao.Extended.Plugin.SDK/build)

## See also

- [Create your first plugin](./PluginSDK2-GettingStarted.md)
- [Plugin package format](./PluginSDK2-Packages.md)
- [Troubleshoot plugins](./PluginSDK2-EngineeringNotes.md)
