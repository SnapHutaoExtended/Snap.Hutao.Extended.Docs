---
description: "This hotfix resolves a game launch failure after enabling ordinary injection and restores the original injection description."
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

# 2.1.11.1 Release

This hotfix resolves a **game launch failure after enabling ordinary injection** and restores the original injection description.

## 🔨 Bug Fixes

- **【🔨Fix】** Fixed a marshalling exception in Native AOT clients while verifying the injection plugin Authenticode signature, which prevented the game process from starting.
- **【🔨Fix】** Restored the original injection feature description. Server authorization, download verification, signature checks and scheduled cache cleanup are unchanged.

## Usage Notes

Update directly from 2.1.11.0. You can keep your installation and `Userdata.db`. Ordinary injection still needs a signed-in Hu Tao Cloud account and valid server authorization. Embedded Yae remains independent.

[Full Changelog](/en/statements/update-log)

[Keep accounts and databases](/en/advanced/msix-migration)

[Installation guide](/en/quick-start) · [Report an issue](/en/statements/bug-report)

[简体中文](/zh/statements/latest) · [繁體中文](/tw/statements/latest) · [English](/en/statements/latest) · [日本語](/jp/statements/latest) · [Bahasa Indonesia](/id/statements/latest) · [Русский](/ru/statements/latest)