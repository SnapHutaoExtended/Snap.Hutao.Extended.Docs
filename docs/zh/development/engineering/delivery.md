---
title: "部署、资源与发行维护"
order: 5
comment: false
pageClass: engineering-handbook
---

# 部署、资源与发行维护

本文适用于胡桃延续版的安装器、静态资源、元数据、文档站及发行渠道。一次发行可以只涉及部分组件，发行记录应明确哪些组件改变、哪些工作树和构建产物进入该次发布，以及其他组件的最低兼容版本。

## 项目职责

| 项目                           | 维护内容                                                                         | 变更后要验证的入口                                         |
| ------------------------------ | -------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| Snap.Hutao.Extended.Deployment | Windows x64 安装器、公开部署模板、更新清单生成工具、开发资源镜像及旧地址兼容脚本 | 干净环境安装、依赖及证书确认、更新、模板渲染               |
| Snap.Metadata                  | 按语言存放的游戏数据快照，供旧版 Git 同步、客户端二进制包生成及业务服务读取      | 快照完整性、二进制包回读、旧版 Git 获取、服务端刷新        |
| Snap.ContentDelivery           | 历史上游分支及其来源、许可、第三方二进制说明                                     | 上游来源及许可索引。与 Extended 正式安装和更新链路分开维护 |
| Snap.Hutao.Extended.Static     | GitHub Releases 发行附件、备用下载说明和 SHA-256 校验值                          | 已签名文件的下载、完整校验及断点续传                       |
| Snap.Hutao.Extended.Docs       | 六种语言的文档、VitePress 主题、下载页及站点生成脚本                             | 文档预览、导航、内容构建、下载及客户端直开的页面           |
| Snap.Hutao.Extended.Pages      | GitHub Pages 使用的已构建站点                                                    | 自定义域名、HTTPS、页面内容、资源和页面部署记录            |
| 组织的 .github 仓库            | `profile/README.md` 中的项目介绍、仓库索引、下载、文档及反馈入口                 | 组织首页公开显示及各入口                                   |
| 私有 Archive 仓库              | API、Server 和 Deployment 公开前的原始历史                                       | 归档的可读取性、对象完整性及访问权限                       |

源码与上游历史中的署名和许可证保留原样。公开文档用占位符描述内部连接、主机和证书配置。准备公开提交或附件时，检查新增历史、构建输出及文档静态目录，排除密钥、真实配置、日志、用户数据库、调试数据和未授权素材。归档的查证、恢复和公开审查按独立的维护任务处理。

[源码与仓库](../repositories.md) · [组织主页源码](https://github.com/SnapHutaoExtended/.github/blob/main/profile/README.md) · [上游内容来源和许可说明](https://github.com/SnapHutaoExtended/Snap.ContentDelivery/blob/main/THIRD_PARTY_NOTICES.md)

## 安装器和部署模板

在 Deployment 仓库根目录使用 .NET 10 SDK 构建。发布候选来自已核对的源码提交，以下构建命令生成待签名的程序。

```powershell
dotnet build src/Snap.Hutao.Extended.Deployment.slnx -c Debug -p:DisableTransitiveFrameworkReferenceDownloads=true
dotnet publish src/Snap.Hutao.Extended.Deployment/Snap.Hutao.Extended.Deployment.csproj -c Release -r win-x64 -p:DisableTransitiveFrameworkReferenceDownloads=true
```

业务服务和 API 各自构建，再由 Deployment 提供的 Compose、Nginx 及环境模板连接。在 `deploy` 目录准备自己的配置后执行 `docker compose -f compose.example.yaml config --quiet`，并在目标环境用 `nginx -t` 核对反向代理配置。日常升级沿用已确认的生产持久化卷和数据盘，避免空卷被当成现有库。配置变更适用于实际镜像版本，确认服务之间的身份、信任代理和路由配置匹配。启用真实邮件前先在隔离环境验收配置和错误处理，正式投递验证使用获准的测试邮箱。

上线前记录当前镜像摘要、配置版本、卷映射、数据库迁移和资源版本。备份数据库及配置，核对数据库备份可读取并可在隔离环境恢复。数据库迁移先用代表性的旧版本数据演练，覆盖旧数据、迁移中断以及回滚可行性。切换后分别检查两项服务健康、代理路由、静态分发和业务读写。搜索日志时优先按请求类型和结果码查询，记录脱敏摘要。[安装器构建](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Deployment#本地构建) · [公开部署模板](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Deployment/tree/main/deploy)

## 元数据与首次初始化

元数据变更单独记录数据版本、来源提交、语言集合、受影响的类别、产物校验值和回退快照。保持 Snap.Metadata 的 `Genshin` 目录内各语言快照完整，校验 `Meta.json`、引用的角色文件和业务服务读取的表。服务端 `App__MetadataSnapshotDirectory` 指向包含 `Genshin` 的目录。新快照先准备完毕并独立验收，再切换服务读取位置。回退时使用完整快照，避免同一版本读取两份来源的表。

使用客户端仓库的 MetadataPublisher 从该快照生成按语言和合并的 `.hutaobin`，逐包用对应客户端读取器回读。发布时检查公开 R2 对象和 Snap.Metadata 的 Git 兼容路径，验证新版按语言优先及源不可用时的回退。API 使用的 Yae `metadata.pb` 有独立的读取格式和版本，应按 API 说明验证，业务服务使用的 `Genshin` 快照不能代替它。

初始化资源按客户端 `StaticResource` 中的类别生成大小清单。新增或恢复图像前需要确认来源、公开分发授权和文件名，检查哈希并实际解码。全量和按需下载都需要验证。Debug 可使用本地或可信局域网的只读镜像，发布验收用 Release 连接正式公开下载源。资源变更需为受影响客户端保留其旧路径所需的兼容对象。

[快照仓库](https://github.com/SnapHutaoExtended/Snap.Metadata) · [元数据打包工具](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/tree/main/tools/Snap.Hutao.Extended.MetadataPublisher) · [CDN 清单与开发镜像](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Deployment/tree/main/deploy/cdn) · [API 资源部署](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.API/tree/main/deployment)

## 发行与切换次序

1. **确定发布范围。** 锁定涉及仓库的提交和所需依赖。客户端程序版本、四段式 MSIX 包版本和安装器版本分别记录，例如 2.1.10、2.1.10.0 和 1.0.8。游戏数据版本独立记录。核对包身份 `Snap.Hutao.Extended`、发布者、x64 架构和安装器读取的清单。数据或协议变更要明确旧客户端上线期间的兼容区间。
2. **构建并签名。** 保留构建命令、SDK、运行时、提交、产物大小和 SHA-256。正式安装器和 MSIX 使用 Dakang233 Root CA 下的 SnapHutaoExtended 代码签名证书。核对 Authenticode、发布者、证书链及根指纹，记录时间戳和吊销检查结果。公开仓库仅保留允许分发的证书公钥，签名私钥和访问凭据由授权人员保管。安装器由用户确认后写入本机证书存储。
3. **生成候选清单。** 在 Deployment 根目录执行 `python deploy/cdn/prepare-feeds.py --release ./release --output ./public-feeds`。输入目录含签名的 EXE、MSIX 及对应 `.appinstaller`。脚本校验描述文件、包参数及依赖，生成本地清单。对比生成目录和当前清单，核对安装器与客户端版本、下载地址及 SHA-256，并保存切换前的清单。不同身份的旧客户端使用独立兼容清单。运行部署脚本测试覆盖本次变更。
4. **验收候选。** 在干净的 Windows Sandbox 测试安装、证书提示、VC 运行库、首启及首次资源下载。再验证升级、卸载重装、多库选择、库备份、旧记录保留及重要回归点。使用隔离数据核对数据库完整性与记录。记录安装时是否使用本地候选源，区分候选验收和公网验证。
5. **先上传版本文件。** 主下载使用 `static-hutao.dakang233.com` 上的 R2，备用使用 Static 的 GitHub Releases。分发同一份已签名的 Windows 安装器与 MSIX，连同所需依赖先核对 HTTPS、整包大小及哈希、Range 续传和签名。版本化文件使用确定的内容，已对用户公开的签名包后续修订使用新版本。客户端仓库的 CI 分发工作流使用 `_assets/ci/`，不作为向正式路径上传的命令。
6. **切换公开清单。** 用已验收的产物更新正式客户端 `.appinstaller`、客户端与安装器版本 JSON，以及受影响的兼容入口。从外部网络重新读取清单，确认内容、缓存策略、对应文件及跨域下载。保留旧文件和切换前清单以便快速止损。验证公网就地升级以及独立 Sandbox 的真实下载和安装后，完成发行验收记录。
7. **发布公告和文档。** 发行标题和条目延续 2.0.2 起的格式。更新 Docs 六种语言的最新公告、历史记录及下载页使用的安装器版本和哈希。同步 GitHub Release 正文及 Static 校验和。确认页面与正式下载路径一致，再复查组织首页与问题反馈链接。发布说明应区分已经实测的动作和缺少线上样本的功能。

[Windows 安装与证书说明](../../quick-start.md) · [发布渠道与应用更新](../maintainers/appinstaller-release.md) · [数据库备份及接管](../../advanced/msix-migration.md) · [GitHub Releases](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Static/releases/latest)

在 `deploy/cdn` 目录检查清单、开发资源镜像及旧地址处理。

```powershell
python -B -m unittest discover
node --test legacy.test.mjs
```

## 文档站和组织主页

在 Docs 的 `docs/<locale>/` 下编辑内容。共享布局和下载组件在 `docs/.vitepress/`。目前站点包括 zh、tw、en、id、jp、ru。简繁各自维护，构建只从该语言的文件生成目录。新增工程说明可先发布对应语言，供客户端直接打开的使用条款、隐私、反馈、下载和公告等入口需要保持现有多语言覆盖。更改路径时同步导航和链接，保留历史公告标题的锚点。

在 Docs 根目录安装锁定的依赖，完成预览和生产构建。CI 提供构建产物，Pages 发布为独立操作。

```powershell
corepack pnpm install --frozen-lockfile
corepack pnpm docs:dev
corepack pnpm lint
corepack pnpm docs:build
```

停止预览后执行后两条命令。构建生成 `docs/dist/`。将构建结果部署到 Pages 的 `main` 根目录，保留 `CNAME`、`.nojekyll` 和语言中立入口，核对从哪个 Docs 提交构建。页面改动回到 Docs 修复。部署完成后从公网检查首页和改动页面，实点下载和反馈，并核对生成资产可用。组织主页通过 .github 仓库的 `profile/README.md` 维护，仓库索引变化时一并核对文档中的项目目录。

[Docs 构建与发布说明](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Docs#publishing) · [Pages 发布仓库](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Pages)

## 故障处置和回滚

| 故障                   | 优先核对                                              | 恢复动作及验证                                                                                                           |
| ---------------------- | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| 首次安装或自动更新失败 | 证书链、签名、x64、包身份、依赖下载、清单与二进制哈希 | 恢复已知可用的更新入口，核对 URL、Range 和 SHA-256。已升级设备先验证数据兼容性，使用修复后的更高版本继续升级             |
| R2 或静态域名异常      | DNS、TLS、对象是否存在、缓存、清单和静态重定向        | 在有权切换的范围内恢复对象或路径，核对 GitHub 备用包。安装器 EXE 可从备用站下载，安装过程仍需能访问其清单和依赖          |
| 业务容器或代理升级异常 | 正在运行的镜像、卷、迁移状态、代理规则和权限          | 如与当前数据库结构兼容，用对应旧镜像及配置恢复。遇到不兼容迁移时先保护现有数据，依据恢复演练和允许丢失的数据时间范围决策 |
| 元数据或首启图片失败   | 快照版本、语言、清单哈希、类别和缺失文件              | 恢复先前完整快照，验证旧版 Git、新版二进制、服务端刷新及按需加载                                                         |
| 文档发布异常           | Pages 发布状态、来源提交、域名及生成页面              | 恢复已知可用构建或从修复后的 Docs 重新生成，核对下载与客户端直开入口                                                     |

发布负责人记录异常发生时间、受影响版本、当前状态、操作范围和停止条件，保留已验证的副本。遇到目标状态变更，暂停切换并重新核对版本。重启共用代理、重置或恢复生产库、改动域名及信任链、清理资源和更改仓库可见性均可能影响其他使用者，实施前核对授权和回滚条件。
