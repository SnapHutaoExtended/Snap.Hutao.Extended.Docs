---
description: "本次更新改进了 Yae 成就与背包物品同步，修复了部分装备归属丢失的问题。客户端与安装器现已启用「胡桃延续版」这一名称。"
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

# 2.1.8.0 Release

本次更新改进了 **Yae 成就与背包物品同步**，修复了部分装备归属丢失的问题。客户端与安装器现已启用「胡桃延续版」这一名称。

## 🎉 新增功能

- **【🎉新增】** 安装器新增简体中文、繁体中文和英文界面，可跟随 Windows 的首选界面语言显示。
- **【🎉新增】** 背包物品同步完成后，若本次只获取到物品数据，胡桃会提示本次未能获取装备归属。

## ✨ 功能优化

- **【✨优化】** 开始菜单、窗口标题和安装器统一显示「胡桃延续版」。在设置页可以查看全称「胡桃非官方延续版」和简称 HutaoUE。
- **【✨优化】** 更新 Yae.Lib 至 5.6.1，改进成就和背包物品同步对不同游戏版本的兼容性。

## 🔨 问题修复

- **【🔨修复】** 修复缺少部分角色数据时，成就或背包物品可能无法同步的问题。
- **【🔨修复】** 修复背包同步时可能丢失已有装备归属的问题。在当前账号下能唯一匹配到的同一件装备会保留原有归属，无法确认的装备显示为未知。
- **【🔨修复】** 修复安装器将较旧的线上版本提示为可用更新的问题。

## 使用提示

从 2.1.7.0 升级时，直接检查更新即可，无需卸载。请先退出其他版本的胡桃。若检测到多个 `Userdata.db`，请按路径、大小和修改时间选择，避免手动覆盖。

[完整更新记录](/zh/statements/update-log)

[保留账号和数据库](/zh/advanced/msix-migration)

[安装指南](/zh/quick-start) · [反馈问题](/zh/statements/bug-report)

[简体中文](/zh/statements/latest) · [繁體中文](/tw/statements/latest) · [English](/en/statements/latest) · [日本語](/jp/statements/latest) · [Bahasa Indonesia](/id/statements/latest) · [Русский](/ru/statements/latest)
