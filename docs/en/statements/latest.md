---
description: "This update restores ordinary game injection under real-time server authorization. It is off by default and requires a registered, signed-in Hu Tao Cloud account with server approval."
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

# 2.1.11.0 Release

This update restores **ordinary game injection under real-time server authorization**. The feature is off by default and requires a registered, signed-in Hu Tao Cloud account with server approval. Embedded Yae keeps its separate consent.

## 🎉 New Features

- **【🎉New】** Ordinary game injection is off by default. Before each launch the client asks the server in real time and downloads injection files only when injection is enabled globally or for this machine. When offline, signed out, unauthorized or unable to reach the server, the game starts normally.
- **【🎉New】** The server supports globally disabled, globally enabled and selected-machine allowlist modes. Authorization is tied to the Hu Tao Cloud account and device. Status and download endpoints require valid credentials, and changes apply immediately.
- **【🎉New】** The client loads only injection plugins with a valid Authenticode signature from a trusted certificate and verifies the server artifact hash and short-lived lease. Injection files use a dedicated cache that is cleaned automatically ten minutes after client startup completes.

## Usage Notes

Use Check for updates to upgrade from 2.1.10.0. You can keep your installation and `Userdata.db`. The injection switch is available only while server authorization is valid; earlier settings do not bypass the live check. Normal launch and Embedded Yae remain independent.

[Full Changelog](/en/statements/update-log)

[Keep accounts and databases](/en/advanced/msix-migration)

[Installation guide](/en/quick-start) · [Report an issue](/en/statements/bug-report)

[简体中文](/zh/statements/latest) · [繁體中文](/tw/statements/latest) · [English](/en/statements/latest) · [日本語](/jp/statements/latest) · [Bahasa Indonesia](/id/statements/latest) · [Русский](/ru/statements/latest)