---
description: "本次更新统一了插件开发工具和项目的命名，并修复了 C# 插件模板首次编译失败的问题。"
comment: false
externalLinkIcon: false
index: false
sidebar: false
navbar: false
footer: false
copyright: false
editLink: false
breadcrumbExclude: true
breadcrumb: false
lastUpdated: false
contributors: false
backToTop: false
pageInfo: false
---

# 2.1.9.0 Release

本次更新统一了**插件开发工具和项目的命名**，并修复了 C# 插件模板首次编译失败的问题。

## ✨ 功能优化

- **【✨优化】** 客户端、安装器和插件工具的项目名统一使用 `Snap.Hutao.Extended` 前缀。开发文档已同步更新项目路径、构建命令和[插件入门示例](/zh/development/PluginSDK2-GettingStarted)。
- **【✨优化】** 插件 SDK 的包名改为 `Snap.Hutao.Extended.Plugin.SDK`。宿主继续使用原有的 WinRT 服务与契约标识。

## 🔨 问题修复

- **【🔨修复】** 修复使用 C# 模板创建插件后，首次单独编译项目时可能找不到 `Plugin_XamlTypeInfo` 的问题。

## 使用提示

从 2.1.8.0 升级时，直接检查更新即可，无需卸载或手动迁移 `Userdata.db`。旧版中指向「养成计划」的链接仍可使用。

[完整更新记录](/zh/statements/update-log)

[保留账号和数据库](/zh/advanced/msix-migration)

[安装指南](/zh/quick-start) · [反馈问题](/zh/statements/bug-report)

[简体中文](/zh/statements/latest) · [繁體中文](/tw/statements/latest) · [English](/en/statements/latest) · [日本語](/jp/statements/latest) · [Bahasa Indonesia](/id/statements/latest) · [Русский](/ru/statements/latest)
