---
title: "插件架构"
description: "SDK 2.0 使用 Windows Runtime (WinRT) 作为宿主与插件的应用程序二进制接口 (ABI)。C# Native AOT 与 C++/WinRT 插件共享契约和包格式。"
order: 11
---

# 插件架构

SDK 2.0 使用 Windows Runtime (WinRT) 作为宿主与插件的应用程序二进制接口 (ABI)。C# Native AOT 与 C++/WinRT 插件共享契约和包格式。

## 概述

核心接口由 MIDL 将 `HutaoPlugin.idl` 编译为 `Contracts.winmd`；业务接口由 CsWinRT Authoring 生成 `Services.winmd`。WinMD 是 Windows Runtime 元数据，描述接口、参数与类型。C# 使用 CsWinRT 生成投影，C++ 使用 C++/WinRT 生成头文件或模块。C# Native AOT 将代码提前编译为原生 DLL。宿主通过 `LoadLibraryExW` 加载 DLL，并调用 `HutaoPluginCreate` 获取 `IHutaoPlugin`。
```text
HutaoPlugin.idl → MIDL → Contracts.winmd
C# Authoring → Services.winmd
         ↓
CsWinRT / C++/WinRT → native DLL → PluginPack → .hutao
         ↓
Host → HutaoPluginCreate → IHutaoPlugin → IPluginContext
```

## 生命周期

| 成员 | 描述 |
| --- | --- |
| `OnLoad(context)` | 获取上下文、注册默认设置及初始贡献。 |
| `OnInstall()` | 新包哈希首次安装时执行；使用幂等操作初始化私有数据。 |
| `OnEnable()` | 注册视图、导航和命令；成功后公开贡献。 |
| `OnDisable()` | 撤销贡献、解除事件订阅、取消插件工作并释放会话对象。 |
| `OnUninstall()` | 卸载活动实例时，在 OnDisable 后清理插件业务数据；默认保留用户数据。 |

生命周期由宿主的 UI STA（单线程单元）调用。`OnLoad` 成功后可执行 `OnInstall`，随后调用 `OnEnable`。禁用时宿主撤销贡献；DLL 映射保留到进程退出。卸载已禁用包时直接移除包文件。视图工厂按导航请求创建 UI，离开视图时宿主调用 `OnClosing`，然后移除控件树。

## 游戏附加库与加载边界

插件本体是在 Snap.Hutao.Extended 进程内执行的原生 DLL，由宿主直接调用 `HutaoPluginCreate` 和生命周期方法。`IPluginContext` 面向宿主进程内的功能与 UI；游戏内原生扩展通过清单声明的 `gameLibraries` 单独交付，不经过 `OnEnable` 直接加载进游戏。

需要在游戏进程内运行的附加库放在包内顶层 `inject/*.dll`，数量为 1–16，并在清单中同时声明 `game-libraries` 能力和 `gameLibraries` 列表。路径必须唯一且显式声明；打包和安装验证会检查这些文件属于清单、为原生 x64 DLL 且哈希一致，运行时不会扫描目录加入未声明文件。

宿主只在已批准、已启用且活动的插件会话中贡献声明的附加库。实际加载仅发生在用户通过胡桃启动游戏、启用本地普通注入并得到服务器实时授权之后：宿主先验证注入租约、下载并校验产物，加载经 Authenticode 签名的 Island，再在恢复游戏主线程前加载这些游戏附加库。普通启动、离线、未登录、服务器策略未允许当前账号或设备、游戏版本没有对应产物、协议过期、授权被撤销或产物校验失败时，游戏按普通方式运行，附加库不会被加载。

PrototypeHost 只验证宿主进程内的 ABI、页面和生命周期，不执行普通游戏注入，也不加载 `gameLibraries`。携带游戏附加库的插件需要在满足上述授权条件的正式宿主中验收。

## 说明

在 UI 线程获取 `CaptureDispatcher()`（C++ 为 `context.Dispatcher()`），将调度器保存到后台任务。后台处理普通数据，通过 `InvokeAsync` 在 UI 上运行回调。C# WinUI 异步事件使用 `RunOnUiAsync` 建立插件运行时的同步上下文；该方法要求从 UI 线程进入。宿主和 Native AOT 插件各自拥有托管运行时，同步上下文也各自独立。

插件以宿主进程权限执行原生代码。能力声明用于 SDK 服务的授权检查；文件哈希用于完整性验证。安装来自可信发布者的包。使用 `PackageDirectory` 读取随包分发的资源，使用 `DataDirectory` 保存插件私有持久化文件。

## 源代码

- [`contracts/HutaoPlugin.idl`](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/blob/main/src/Snap.Hutao.Extended.Plugin.SDK/contracts/HutaoPlugin.idl)
- [`libraries/Snap.Hutao.Extended.Plugin.SDK/HutaoPlugin.cs`](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/blob/main/src/Snap.Hutao.Extended.Plugin.SDK/libraries/Snap.Hutao.Extended.Plugin.SDK/HutaoPlugin.cs)

## 另请参阅

- [API 参考](./PluginSDK2-API.md)
- [插件包格式](./PluginSDK2-Packages.md)
- [定义宿主服务](./PluginSDK2-Authoring.md)
