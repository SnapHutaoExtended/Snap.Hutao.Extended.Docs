---
description: "本次更新恢复了胡桃通行证、云端统计和在线背景，新增幽境危战统计。普通游戏注入已停用，Embedded Yae 仍可单独使用。"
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

# 2.1.10.0 Release

本次更新恢复了**胡桃通行证、云端统计和在线背景**，新增幽境危战统计。普通游戏注入已停用，Embedded Yae 仍可单独使用。

## 🎉 新增功能

- **【🎉新增】** 在「幽境危战」中保留「官方热门角色」，新增「胡桃云统计」。可切换本期和上期、单人和联机，查看角色使用率、分难度通关人数、平均用时和最快用时。确认提交后才会计入统计，同一期同一账号在每种模式下只计一次。
- **【🎉新增】** 设置中新增「分享崩溃摘要」，默认关闭。开启后，客户端下次启动时会向胡桃云发送应用版本、Windows 大版本和错误类别。关闭会清空待发摘要。

## ✨ 功能优化

- **【✨优化】** 「幻想真境剧诗」可以分别查看本期和上期的样本数与角色统计。全球祈愿统计在暂无样本时显示提示，加载失败时可手动刷新。
- **【✨优化】** 官方启动器壁纸和必应每日一图优先从图片提供方获取。胡桃每日一图和旧版壁纸接口继续可用。
- **【✨优化】** 维护者可在胡桃云后台预览、发布、编辑和撤回公告，并指定适用语言和客户端版本。

## 🔨 问题修复

- **【🔨修复】** 修复胡桃通行证注册、重置密码时验证码邮件可能发送失败的问题。邮件发送失败时会明确提示。
- **【🔨修复】** 修复深境螺旋跨期后部分统计丢失、重复上传影响排行，以及全球祈愿统计遗漏部分卡池和样本的问题。
- **【🔨修复】** 修复部分角色攻略入口失效的问题。没有直达链接时，可在官方社区搜索对应角色的攻略。

## 使用提示

从 2.1.9.0 升级可直接检查更新，无需卸载或迁移 `Userdata.db`。2.1.10.0 无法开启普通游戏注入，旧设置不会恢复该功能。普通启动和 Embedded Yae 不受此限制。

[完整更新记录](/zh/statements/update-log)

[保留账号和数据库](/zh/advanced/msix-migration)

[安装指南](/zh/quick-start) · [反馈问题](/zh/statements/bug-report)

[简体中文](/zh/statements/latest) · [繁體中文](/tw/statements/latest) · [English](/en/statements/latest) · [日本語](/jp/statements/latest) · [Bahasa Indonesia](/id/statements/latest) · [Русский](/ru/statements/latest)
