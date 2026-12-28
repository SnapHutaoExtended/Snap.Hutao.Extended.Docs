---
title: "Windows 客户端开发与维护"
description: "胡桃延续版客户端的功能分工、数据库与资源契约、维护和验收流程。"
order: 3
comment: false
pageClass: engineering-handbook
---

# Windows 客户端开发与维护

客户端仓库包含 Windows x64 WinUI 3 应用、插件 SDK、源生成器、SQLite 架构与模型生成、元数据发布工具和打包脚本。应用使用 .NET 11，主解决方案为 `src/Snap.Hutao.Extended/Snap.Hutao.Extended.slnx`。下文的 `Core/`、`Service/`、`ViewModel/`、`UI/` 和 `Web/` 均相对应用项目目录。[客户端仓库](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended) · [构建指南](../build.md)

## 功能与维护范围

| 功能                             | 客户端入口或实现                                                                                                                | 维护时核对                                                                                                                                                 |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 首次启动、主页和设置             | `ViewModel/Guide/`、`ViewModel/Home/`、`ViewModel/Setting/`、`Service/Metadata/`、`Service/StaticResource/`                     | 语言与地区切换、资料目录选择、元数据初始化、图片预载和按需加载、网络恢复后的重试。                                                                         |
| 通行证、账号与云备份             | `ViewModel/HutaoPassport/`、`Web/Hutao/HutaoPassportClient.cs`、`Service/User/`、`Service/GachaLog/`                            | 胡桃通行证与米游社、HoYoLAB 游戏账号分别管理。区分验证码、登录会话、游戏角色切换、备份与恢复各自的成功状态。云账号接口变更与 Server 协调。                 |
| 祈愿记录与全球统计               | `ViewModel/GachaLog/`、`Service/GachaLog/`、`Service/UIGF/`、`Web/Hutao/GachaLog/`                                              | 核对本地档案、UIGF 导入导出、重复记录、云端备份和六类全球分布。分别显示未登录、无样本和请求失败，加载失败后允许重试。                                      |
| 成就存档与 Embedded Yae          | `ViewModel/Achievement/`、`Service/Achievement/`、`Service/Yae/`、`Service/Feature/`                                            | 保持手工管理、UIAF 导入导出、选中档案和采集写入的边界。采集使用单独授权，解析失败时保留既有记录。                                                          |
| 角色资料、背包及养成计划         | `Service/AvatarInfo/`、`Service/Backpack/`、`Service/Inventory/`、`Service/Cultivation/`                                        | 校验账号和档案归属、元数据 ID、材料数量和缺图回退。换号或刷新后须核对页面与持久记录一致。                                                                  |
| 实时便笺、签到、旅行札记与日历   | `Service/DailyNote/`、`Service/SignIn/`、`ViewModel/TravelersDiary/`、`ViewModel/Calendar/`、`Web/Hoyolab/`                     | 区分国服和国际服、账号状态、官方数据与缓存。验证切换角色、会话失效、服务不可达和通知显示。                                                                 |
| 深境螺旋、幻想真境剧诗、幽境危战 | `Service/SpiralAbyss/`、`Service/RoleCombat/`、`Service/HardChallenge/` 及对应的 `ViewModel/`                                   | 区分个人战绩、官方数据和胡桃云统计。核对本期与上期、空结果、周期切换、提交确认和失败反馈。幽境危战另核对单人、联机和难度。                                 |
| 百科、攻略与图片                 | `ViewModel/Wiki/`、`Service/Metadata/`、`Service/StaticResource/`、`Web/Hutao/Strategy/`                                        | 按语言验证角色、武器和怪物元数据。检查攻略跳转、无直达链接时的处理和资源解码。                                                                             |
| 外观与在线背景                   | `Service/BackgroundImage/`、`Web/Hutao/Wallpaper/`                                                                              | 分别验证必应、官方启动器、胡桃每日一图。前两项优先向图片提供方请求，胡桃每日一图使用兼容接口。覆盖取消、网络失败、损坏文件和没有系统 WebP 扩展的 Windows。 |
| 启动、游戏管理与悬浮窗           | `ViewModel/Game/`、`Service/Game/`、`ViewModel/Overlay/`                                                                        | 核对检测、普通启动、启动参数、恢复启动、关闭、游戏路径和地区转换。普通注入默认关闭，开启后实时查询服务器授权、下载并验证租约与插件签名；离线、未登录或拒绝时降级普通启动。                                                            |
| 公告、反馈、更新与崩溃摘要       | `Service/Announcement/`、`ViewModel/Feedback/`、`Service/Update/`、`Core/Logging/CrashSummary*.cs`                              | 检查公告语言与版本筛选、更新确认、反馈脱敏。崩溃摘要默认关闭，开启后仅发送约定字段，关闭后清空待发摘要。                                                   |
| 插件中心、SDK 与账户洞察         | `Service/Plugin/`、`ViewModel/Plugin/`、仓库的 `src/Snap.Hutao.Extended.Plugin.SDK/`、`Service/AccountInsights/`、`Service/AI/` | 插件涉及用户信任、WinRT ABI 和启停生命周期。账户洞察单独验收模型配置、发往模型的数据范围、会话保存与取消，使用本地测试数据和测试服务。                     |

[功能手册](../../features/index.md) · [客户端源码](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/tree/main/src/Snap.Hutao.Extended/Snap.Hutao.Extended)

## 修改客户端的约定

- 从实际功能入口复现。UI 负责交互和状态，业务流程放在相应 Service，HTTP DTO 和序列化上下文留在 Web，数据写入沿用现有存储接口。新增服务或命令沿用相邻实现的注入和源生成模式。
- 验证 WinUI 页面首次进入、返回后重进、切窗和关闭。UI 绑定集合在 UI 线程更新。导航离开时取消不再需要的请求，避免较早返回的请求覆盖当前账号、周期或筛选条件。
- 用户可见文本使用现有本地化资源键。检查格式化占位符、长文本、键盘焦点和屏幕阅读器标签。修改 XAML 绑定、JSON 上下文、WinRT 互操作或生成代码时，执行相应检查脚本并检查实际发布配置。
- C# 项目使用中央依赖版本。更新依赖时检查许可证、受影响项目、发布目录的原生和托管依赖，以及 ReadyToRun 或 Native AOT 的实际使用路径。保留上游许可证和署名。
- 与其他 Agent 同时修改时，先交接资源键、XAML 根类型、DTO、迁移和生成产物，避免各自修改同一契约。PR 记录受影响功能、兼容范围、已验收场景和待验证事项。

[客户端约定](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/blob/main/CLAUDE.md) · [窗口与生命周期](../maintainers/window-hosting.md) · [构建与发布应用](../maintainers/aot-readiness.md)

## 数据库与存档

`Core/Database/DatabaseStartup.cs` 和 `UserDatabaseStore.cs` 负责发现、选取与接管现存数据库。默认持久目录是 `文档\Hutao`。找到一个可用库时，首次接管先备份再打开。多个候选库由用户按来源、路径、大小和时间选择。已选库在持久目录中继续原地使用，应用包目录中的库先完整备份再转入持久目录，目标冲突时使用独立目录。

结构已兼容时直接使用原库。结构需要升级时，先在备份副本上验证，再对选定库执行事务升级。应用保留旧字段和已停用表中的历史记录。曾选库离线、源库受锁、损坏或结构未知时，报告状态并停止接管。已经选用且结构符合当前版本的持久库，日常启动可直接打开。设置中的数据目录切换由 `Snap.Hutao.Extended.active` 记录，重启后生效。

维护时先复制测试库到隔离目录。确认客户端正常退出，并按现有备份流程处理 WAL 或回滚日志。测试空目录、单库、多库取消、路径暂不可用、包目录转存冲突、旧结构和当前结构。对比账号关联、选中存档、各表业务记录及迁移历史，并执行 SQLite 完整性与外键检查。升级前后做行级比对，卸载前后对稳定文件取哈希，同时核对首次接管备份。

变更结构、模型或查询时，保留已发布迁移标识，用仓库工具生成 SQL、EF 模型及查询拦截器。先在独立副本试验恢复，再确认旧库可读或可升级。支持工单只收集脱敏错误与最小复现，数据库、备份和账号凭据留在用户侧。[既有数据库接管](../../advanced/msix-migration.md) · [数据库架构与预编译查询](../maintainers/database-aot.md)

## Embedded Yae 与普通启动

普通启动和恢复启动独立于 Embedded Yae。普通注入以服务器实时授权为准，未开启本地开关时不请求授权；开启后遇到离线、未登录、无权限或产物校验失败均按普通启动处理。注入缓存位于独立目录，应用初始化完成后十分钟开始清理。旧版只读停用声明仅作兼容保留。

Embedded Yae 的授权、版本匹配、采集结果解析和档案写入分别验收。出现异常时，记录客户端构建、游戏版本和地区、API 配置请求状态、发布包中依赖的版本、界面错误以及数据是否写入。游戏版本更新后先用已知正确的样本检查支持范围。客户端项目通过中央包管理维护随包依赖，打包脚本核对实际发布目录。

优先用合成样本验证无结果、异常内容、重复导入和数据库写入失败。失败分支须保留原档案。需要真实游戏验证时，使用授权测试环境与隔离存档，只在交付记录中保留脱敏摘要。无游戏的 Sandbox 用于验证可见入口、授权隔离、失败提示与包内容。单独记录 API 配置、解析、打包和真实游戏验收结果。

[启动功能说明](../../features/game-launcher.md) · [成就管理](../../features/achievements.md) · [发布目录运行时检查](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/blob/main/scripts/Test-PackageRuntime.ps1)

## 元数据、图片与更新

- 验证当前游戏元数据语言的 R2 二进制资源包，Git 快照用于兼容路径。元数据变更与 `Snap.Metadata` 和发布侧协调，核对协议、分类、地区、语言、缓存回退和首启。目录或格式变更影响旧版时，同时验收旧版 Git 同步。
- 公开图片、首启资源、安装器和 MSIX 使用公开分发入口。修改图片路径时核对缓存标识、原缓存命中、按需下载与内置图像优先级。线上图片异常分别检查提供方响应、客户端缓存和解码。
- Debug 可通过 `HUTAO_DEV_ASSET_ORIGIN` 从可信本机或私有 IPv4 镜像读取公开静态资源。镜像沿用分发路径与校验要求，检查 `GET` 和 `HEAD`。Release 须单独验证实际静态源与文档地址。
- 非打包应用测试进程可通过绝对路径 `SNAP_HUTAO_PROFILE_ROOT` 启动隔离配置。MSIX 使用干净 Sandbox 或专用 Windows 测试账户。使用合成数据库、缓存和有权使用的资源。
- MSIX 更新由 `Service/Update/` 通过 `.appinstaller` 描述文件执行。核对包身份、发布者、签名、架构和版本，确保安装描述及更新清单引用同一签名包。包通过隔离验收并可公开获取后再切换正式更新清单。

[元数据与二进制资源包](../maintainers/proto-metadata.md) · [图片缓存](../maintainers/image-loading.md) · [发布渠道与应用更新](../maintainers/appinstaller-release.md)

## 验收与故障处理

| 变更             | 验收用例                                                                                                                                                    |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 业务与界面       | 运行相关单元测试。通过正常入口验证成功、空结果、取消、拒绝和失败。视图改动检查实际运行截图、语言和键盘导航。                                                |
| 数据或格式       | 用隔离数据验证升级、拒绝未知库、回滚和重复执行。记录保存前后条数或摘要。更动 UIGF、UIAF 或其他导入导出格式时，检查往返、非法输入和兼容版本。                |
| 云端契约         | 对照 API 或 Server 的实现与测试请求，核对响应字段、空数组、错误码、登录要求、周期和缓存。登记联动 PR、部署顺序和上一客户端兼容检查。                        |
| 插件或运行时依赖 | 检查插件 ABI 和信任交互、启用与禁用，核对打包产物及运行时依赖，使用 PrototypeHost 和正式应用分别验收。                                                      |
| 正式客户端交付   | 在干净 Sandbox 验证签名安装、首次打开、资源初始化。用上一稳定版验证更新、已有数据、卸载和重装。记录客户端、安装器和依赖版本、哈希、测试系统及每个验收结果。 |

在客户端仓库根目录按变更运行检查。将 `$publishDir` 设为实际发布目录。生成和发布步骤见构建指南，Native AOT 产物使用 `NativeAOT` 检查。

```powershell
dotnet test src/Snap.Hutao.Extended/Snap.Hutao.Extended.Test -c Release
dotnet run --project src/Snap.Hutao.Extended/Snap.Hutao.Extended.Database.Schema -c Release -p:SkipDatabaseGeneration=true -- . --verify
./scripts/Test-PackageRuntime.ps1 -PublishDirectory $publishDir -RuntimeKind R2R
```

启动失败时，先确认包版本、发布者、数据目录与权限，再排查应用激活、SQLite、元数据、图片缓存和业务请求。更新失败时记录期望版本与当前版本，核对描述文件、包身份、下载响应和哈希。数据库无法打开时保留源库与备份，在副本中排查。工单记录复现所用客户端、Windows、语言和打包模式，分别说明源码测试、系统安装与真实游戏运行结果。

[插件测试](../PluginSDK2-Testing.md) · [问题反馈](../../statements/bug-report.md) · [维护者指南](../maintainers/index.md)
