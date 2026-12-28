---
title: "源码与仓库"
order: 0
comment: false
---

# 源码与仓库

胡桃非官方延续版（Snap Hutao Unofficial Extended，简称 HutaoUE）由 [SnapHutaoExtended](https://github.com/SnapHutaoExtended) 独立维护。客户端、安装器、公共 API、云服务和本站的源码均已公开。

[下载安装器](/zh/download) · [构建客户端](/zh/development/build) · [参与贡献](/zh/development/contribute)

## 源码

| 仓库 | 用途 | Issues |
| --- | --- | --- |
| [Snap.Hutao.Extended](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended) | Windows 客户端、插件 SDK 和元数据打包工具 | [查看议题](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/issues) |
| [Snap.Hutao.Extended.Deployment](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Deployment) | Windows 安装器及服务部署示例 | [查看议题](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Deployment/issues) |
| [Snap.Hutao.Extended.API](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.API) | 客户端更新信息、资源跳转和壁纸等公共接口 | [查看议题](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.API/issues) |
| [Snap.Hutao.Extended.Server](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Server) | 胡桃通行证、云服务和网站前端 | [查看议题](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Server/issues) |
| [Snap.Hutao.Extended.Docs](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Docs) | 本站六种语言的文档和 VitePress 主题 | [查看议题](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Docs/issues) |

## 数据与发布

| 仓库 | 用途 |
| --- | --- |
| [Snap.Metadata](https://github.com/SnapHutaoExtended/Snap.Metadata) | 供客户端和服务端使用的多语言游戏元数据快照 |
| [Snap.ContentDelivery](https://github.com/SnapHutaoExtended/Snap.ContentDelivery) | 上游内容分发项目的分支，包含源码、签名清单和第三方文件 |
| [Snap.Hutao.Extended.Static](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Static) | 通过 [Releases](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Static/releases/latest) 提供签名安装器和 MSIX 安装包 |
| [Snap.Hutao.Extended.Pages](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Pages) | 本站的构建产物，由 GitHub Pages 托管 |

## 反馈与修改

跨仓库开发、Agent 分工及各项目维护说明见[工程手册](./engineering/index.md)。

在对应源码仓库的 Issues 中查找已有问题，或向该仓库的 `main` 分支提交拉取请求。修正文档时请修改 Docs 中对应语言的 Markdown。安装和运行问题请先阅读[反馈指南](/zh/statements/bug-report)，公开附件前请移除个人信息和登录凭据。
