---
description: "This release standardizes project and plugin tool names and fixes a build failure in the C# plugin template."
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

This release standardizes **project and plugin tool names** and fixes a build failure in the C# plugin template.

## ✨ Improvements

- **【✨Improved】** The client, installer and plugin tools now use the `Snap.Hutao.Extended` project prefix. The developer guides include updated paths, build commands and a revised [plugin tutorial](/en/development/PluginSDK2-GettingStarted).
- **【✨Improved】** The plugin SDK package is now `Snap.Hutao.Extended.Plugin.SDK`. The host retains the existing WinRT service and contract identifiers.

## 🔨 Bug Fixes

- **【🔨Fix】** Fixed a missing `Plugin_XamlTypeInfo` error that could occur when building a new C# plugin on its own for the first time.

## Usage Notes

To upgrade from 2.1.8.0, check for updates in the app. You can keep the current installation and `Userdata.db` in place. Links to Development Plan from earlier versions still work.

[Full Changelog](/en/statements/update-log)

[Keep accounts and databases](/en/advanced/msix-migration)

[Installation guide](/en/quick-start) · [Report an issue](/en/statements/bug-report)

[简体中文](/zh/statements/latest) · [繁體中文](/tw/statements/latest) · [English](/en/statements/latest) · [日本語](/jp/statements/latest) · [Bahasa Indonesia](/id/statements/latest) · [Русский](/ru/statements/latest)
