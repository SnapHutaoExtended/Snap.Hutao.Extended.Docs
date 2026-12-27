---
title: "构建与验证客户端"
order: 1
comment: false
---

# 构建与验证客户端

在 Windows x64 上安装 .NET 11 SDK、Windows SDK 和 Visual Studio 的桌面 C++ 工具。以下命令均在[客户端源码](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended)根目录运行。

用 Visual Studio 打开[主解决方案](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/blob/main/src/Snap.Hutao.Extended/Snap.Hutao.Extended.slnx)。客户端和数据库项目使用仓库内的[源生成器](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/tree/main/src/Snap.Hutao.Extended.SourceGeneration)。项目和托管命名空间采用 `Snap.Hutao.Extended` 前缀，旧数据库标识、原生 DLL 名称、插件的 WinRT 契约和服务名称保持兼容。

## 构建与测试

```powershell
dotnet tool restore
dotnet cake --publishAot=false
dotnet test src/Snap.Hutao.Extended/Snap.Hutao.Extended.Test -c Release
dotnet run --project src/Snap.Hutao.Extended/Snap.Hutao.Extended.Database.Schema -c Release -p:SkipDatabaseGeneration=true -- . --verify
```

本地 Cake 构建跳过正式签名。需要安装正式版时，请使用[安装指南](/zh/quick-start)中的发布渠道。

## 打包前检查

把 `$publishDir` 设为实际发布输出目录。下面的命令检查 ReadyToRun 产物的资源和运行时。验证 Native AOT 时把 `R2R` 换成 `NativeAOT`。

```powershell
./scripts/Test-PackageRuntime.ps1 -PublishDirectory $publishDir -RuntimeKind R2R
```

重新生成图标前先安装 Pillow。脚本在无字版原画上排版 EXTENDED 标识，可用 `--font` 指定字体。

```powershell
python scripts/Export-ExtendedIcons.py
```

## 调试时使用本地资源

可在受信任的本机或局域网镜像中按原有路径提供已校验的安装包、元数据、首启 ZIP 和图片。启动 Debug 客户端前，将 `HUTAO_DEV_ASSET_ORIGIN` 设为镜像的 HTTP 或 HTTPS 地址。只接受回环或私有 IPv4 地址，可带端口，不包含用户名、密码、子目录、查询参数或片段。

镜像应直接响应公开资源的 `GET` 和 `HEAD` 请求，不要重定向。Release 构建不包含镜像功能，继续从 R2 和 GitHub 获取资源。

[源码与仓库](/zh/development/repositories) · [安装器](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Deployment) · [技术栈与特别感谢](/zh/development/credits) · [安装与更新](/zh/quick-start)
