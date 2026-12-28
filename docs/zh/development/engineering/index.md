---
title: 工程手册
order: 20
description: 胡桃延续版各个项目的职责、Agent 协作约定和交付维护指南。
pageClass: engineering-handbook
---

# 胡桃延续版工程手册

本手册当前提供简体中文版。

本手册供维护者、贡献者和协作开发的 Agent 使用，适用于胡桃延续版客户端、胡桃云、公共 API、安装器、资源分发与文档。单项功能的使用说明继续列在[功能指南](/zh/features/)，详细的实现约束见各仓库的 `AGENTS.md` 和[维护者指南](../maintainers/index.md)。

## 按工作查阅

| 工作                                                      | 手册                                        |
| --------------------------------------------------------- | ------------------------------------------- |
| 分配 Agent、建立分支或工作树、修改跨仓库契约、提交与交接  | [开发与 Agent 协作规范](./collaboration.md) |
| 定义验收、选择测试、保护账号数据、准备回滚与评审证据      | [质量与验收规范](./quality.md)              |
| 维护 Windows 界面、账号与本地数据库、各游戏工具、插件 SDK | [客户端与插件维护](./client.md)             |
| 维护胡桃云、Web、公共 API、数据迁移、统计和壁纸地址目录   | [云服务与公共 API 维护](./services.md)      |
| 维护安装器、游戏元数据、R2、GitHub Releases、文档与归档   | [分发、发布与回滚](./delivery.md)           |
| 例行维护、处理故障、记录恢复证据                          | [运行维护与故障处理](./operations.md)       |

## 仓库职责

| 仓库                                                                                                  | 职责和修改起点                                                                                                            |
| ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| [Snap.Hutao.Extended](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended)                       | Windows 客户端、插件 SDK、元数据打包工具。首启、账号展示、本地数据库和 UI 回归由客户端维护。见[客户端构建](../build.md)。 |
| [Snap.Hutao.Extended.Deployment](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Deployment) | Windows 安装程序、证书提示、服务部署示例、内容分发和开发镜像工具。引导安装与包更新需要分别验证。                          |
| [Snap.Hutao.Extended.Server](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Server)         | 胡桃通行证、业务数据库与迁移、Redis 会话、胡桃云统计与备份、公告、崩溃摘要、网站和维护者界面。                            |
| [Snap.Hutao.Extended.API](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.API)               | 客户端兼容公共接口、更新信息、资源规则、壁纸地址与版本对应的客户端配置。共享数据库的迁移由 Server 负责。                  |
| [Snap.Hutao.Extended.Docs](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Docs)             | 六种语言的文档源码、站点主题、发行说明和工程手册。                                                                        |
| [Snap.Hutao.Extended.Pages](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Pages)           | GitHub Pages 文档站产物。页面问题在 Docs 修复，经构建验证后发布。                                                         |
| [Snap.Hutao.Extended.Static](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Static)         | GitHub Releases 上的签名安装器和 MSIX、下载说明及哈希。                                                                   |
| [Snap.Metadata](https://github.com/SnapHutaoExtended/Snap.Metadata)                                   | 带许可的多语言元数据快照，保留旧客户的 Git 同步。新版优先使用静态站的对应语言资源包。                                     |
| [Snap.ContentDelivery](https://github.com/SnapHutaoExtended/Snap.ContentDelivery)                     | 上游内容分发分支，维护来源、许可和历史清单记录。延续版 2.1.10 的安装和更新链路独立于此项目。                              |
| [.github](https://github.com/SnapHutaoExtended/.github)                                               | 组织工程约定的发现入口及组织主页。更新项目用途、文档、下载和反馈链接。                                                    |

私有归档保存公开前的历史与审计证据。维护者可在获得访问授权后用副本复核来源或准备恢复，日常缺陷和功能修改从表中对应的工作仓库开始。公开说明中以项目名称描述运维入口，机器位置、凭据和生产恢复步骤保存在受控记录中。公开仓库与问题入口见[源码与仓库](../repositories.md)。

## 系统边界

| 入口或数据               | 服务与使用方                                                                                                                 |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| 客户端首次安装和应用更新 | 安装器与已安装客户端读取 R2 分发的版本清单和签名包。GitHub Releases 提供同一签名文件的下载入口。                             |
| 游戏元数据和图片         | R2 承载公开的初始化资源、语言包和图片。开发时按已有配置使用局域网镜像。旧版兼容接口和 Git 同步由 API 与 Snap.Metadata 支持。 |
| 通行证、备份和统计       | 客户端与胡桃云网站调用 Server。业务数据保存在服务端数据库，用户本地 `Userdata.db` 由客户端管理。                             |
| 壁纸                     | 新版客户端独立获取必应和官方启动器壁纸。胡桃每日一图与旧版三个接口由 API 提供，目录更新服务定时刷新地址。                    |
| 文档和静态入口           | Docs 输出发布到 Pages。业务源站的接口与大文件分发各自验证。                                                                  |

## 标准参考

本手册以项目中可执行的检查、记录和交接为准，采用以下公开标准的过程思路。

| 参考                                                            | 对应实践                                                                 |
| --------------------------------------------------------------- | ------------------------------------------------------------------------ |
| [ISO/IEC/IEEE 12207](https://www.iso.org/standard/90219.html)   | 从需求、实现、验证、发布到维护跟踪责任和结果。                           |
| [ISO/IEC/IEEE 42010](https://www.iso.org/standard/74393.html)   | 用仓库职责、运行时接口和发布路径描述架构。重要变更记录背景、决策和后果。 |
| [ISO/IEC/IEEE 29119-2](https://www.iso.org/standard/79428.html) | 以风险选择测试，记录输入、预期、证据和未覆盖项。                         |
| [NIST SP 800-218](https://csrc.nist.gov/Pubs/sp/800/218/Final)  | 保护源码、测试数据与签名边界，保留可核对的发布证据。                     |
