# Snap.Hutao.Extended.Docs 开发约定

工程、协作、验收和维护约定在 [工程手册](docs/zh/development/engineering/index.md)，操作命令见 [README](README.md)。

- 修改 `docs/<locale>/` 的源码。VitePress 主题与共用配置在 `docs/.vitepress/`。目录从 Markdown 生成，提交时复核生成内容和多语言差异。
- 保留既有页面地址、链接、署名和许可。简体与繁体各自维护，写入另一语种前核对客户端术语。发行说明保持六语版本、下载链接和对应哈希一致。
- 跑 `pnpm lint` 和 `pnpm docs:build`，复核受影响页面、导航、锚点和下载按钮。Pages 只接收验证后的发布产物，`docs/dist/` 由构建生成。
- 补充运维说明时使用公开示例。变更仓库边界、外部接口或发布顺序时更新工程手册和对应仓库入口。
