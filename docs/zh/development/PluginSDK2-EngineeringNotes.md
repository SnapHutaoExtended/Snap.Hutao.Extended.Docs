---
title: "排查插件问题"
description: "本页按构建、加载、线程和资源问题提供诊断方法。从第一个具体错误开始检查，并在修复后重新运行相应用例。"
order: 19
---

# 排查插件问题

本页按构建、加载、线程和资源问题提供诊断方法。从第一个具体错误开始检查，并在修复后重新运行相应用例。

## 概述

### MSB3073 / MIDL

查看 Exec 的首个错误；检查 Windows SDK、cl.exe、还原的 WinMD 及 `project.assets.json`。

### NU1507

按实际包源配置 packageSourceMapping。

### CsWinRT1028 / 1034

跨 ABI 实现类型使用 partial；动态 WinRT 转换使用 DynamicWindowsRuntimeCast。

### C3779

包含或导入定义所需成员的 WinRT 投影（如 Controls.Primitives 中的 ButtonBase）。

### 0x8001010E / RPC_E_WRONG_THREAD

在 UI 线程获取 `CaptureDispatcher()`（C++ 为 `context.Dispatcher()`），将调度器保存到后台任务。后台处理普通数据，通过 `InvokeAsync` 在 UI 上运行回调。C# WinUI 异步事件使用 `RunOnUiAsync` 建立插件运行时的同步上下文；该方法要求从 UI 线程进入。宿主和 Native AOT 插件各自拥有托管运行时，同步上下文也各自独立。

### DLL load / export

使用 C# Native AOT Publish 或 C++ x64 Build；检查 native PE、HutaoPluginCreate 导出和依赖 DLL。

### XAML / PRI

核对 DLL 与 PRI 基名、metadataProvider 全名、组件 URI 和 XBF EmbeddedData。

### Binding

C# AOT 的 `{Binding}` 使用生成的 `ICustomPropertyProvider` 访问 ViewModel 属性。将 ViewModel 声明为 partial，添加 `[WinRT.GeneratedBindableCustomProperty]`，并实现 `INotifyPropertyChanged` 发送属性变更通知。`x:Bind` 在编译时生成访问代码。使用 `PackageDirectory` 构造资源绝对路径；编译型组件资源使用正确的组件 URI。

### 游戏附加库未加载

先确认包是 SDK 2 原生插件、已批准并处于启用状态，清单同时包含 `game-libraries` 与 `gameLibraries`，库文件是唯一的顶层 `inject/*.dll`。随后检查启动链路：游戏须由满足版本要求的胡桃启动，本地普通注入总开关开启，胡桃云账号已注册并登录，服务器策略为全局允许或当前设备已获准，当前游戏版本有匹配产物且协议有效。离线、服务器不可达、设备未获准、授权撤销、租约/产物哈希/Authenticode 校验失败时宿主都会退回普通启动，附加库不会进入游戏。PrototypeHost 不运行这条链路，需在正式宿主核对宿主日志与插件状态。

宿主只加载清单显式声明且哈希一致的库，不会因 `inject/` 目录里出现 DLL 就自动注入。检查包内是否误把文件放在子目录、超过 16 个条目或使用托管程序集。

### 私有依赖 DLL 冲突

管理入口同目录的顶层 `*.dll` 会作为插件私有依赖一起预留并核对哈希。若同名 DLL 已被其他插件驻留，或进程中已加载同名但路径、哈希不同的模块，宿主会报告冲突；将私有的原生依赖改成不冲突的文件名并同步导入表后重新打包。不要把系统 DLL 或宿主已有的 Windows App SDK 组件复制进包里。

## 示例


```powershell
dotnet publish .\samples\CSharpAot\TestPlugin.Aot.csproj -c Release -p:Platform=x64 -p:PublishProfile=NativeAot -tl:off -v:normal
```


## 源代码

- [`build`](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/tree/main/src/Snap.Hutao.Extended.Plugin.SDK/build)
- [`samples/CppCompiled`](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/tree/main/src/Snap.Hutao.Extended.Plugin.SDK/samples/CppCompiled)

## 另请参阅

- [API 参考](./PluginSDK2-API.md)
- [开发 XAML 页面](./PluginSDK2-Xaml.md)
- [构建和测试插件](./PluginSDK2-Testing.md)
