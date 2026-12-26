---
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

# Snap.Hutao.Extended 2.1.7.0

安装前核对 Dakang233 Root CA 和发布者 SnapHutaoExtended。完全退出旧版胡桃，包括托盘中的进程，再启动 2.1.7.0 或更高版本。

找到一个 `Userdata.db` 时，应用先备份再打开。找到多个库时，请按来源、文件路径、大小和修改时间选择。取消会退出。未列出的库可以在数据文件夹页或设置中选择其所在文件夹。

兼容的库直接使用。只有旧结构需要升级时，才先验证副本，再通过事务升级。账号、游戏账号、便笺、祈愿记录和设置都会保留。服务端仍可能要求重新验证身份。

新库默认存放在 `文档\Hutao`。已有持久目录中的库继续原地使用。`Packages` 中的库会完整转存。若目标已有同名库，应用会在 `Snap.Hutao.Extended.Libraries` 中另建目录。原始备份位于 `文档\Hutao\Snap.Hutao.Extended.Backups`，请连同数据库日志一起保管。备份包含个人信息，不要公开上传。

使用 2.1.6.0 或更早版本导入的副本可能不含账号。请在列表里选择仍有完整记录的原库。不同库不会自动合并。两个库都有新记录时请保留两份，切勿手动覆盖。如果数据库损坏、被占用或版本无法识别，启动会停止。请检查原路径和权限，退出其他客户端后重试。

[保留账号和数据库](/zh/advanced/msix-migration)

[安装指南](/zh/quick-start) · [更新历史](/zh/statements/update-log) · [反馈问题](/zh/statements/bug-report)

[简体中文](/zh/statements/latest) · [繁體中文](/tw/statements/latest) · [English](/en/statements/latest) · [日本語](/jp/statements/latest) · [Bahasa Indonesia](/id/statements/latest) · [Русский](/ru/statements/latest)
