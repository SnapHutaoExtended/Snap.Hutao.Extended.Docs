---
category: [开源, 开发]
tag: ["开发", "GitHub"]
icon: iconfont icon-code
order: 3
description: 胡桃工具箱使用 C# 和 .NET 框架开发桌面客户端和服务端。我们广泛地接受来自开源社区的反馈，如果你愿意贡献你的代码，请阅读本页的指导文档。
---

# 贡献你的代码

胡桃工具箱使用 `C#` 和 `.NET 框架` 开发桌面客户端和服务端。我们广泛接受来自开源社区的反馈。如果你有兴趣贡献代码，请阅读本页的指导文档。

胡桃延续版的源码仓库为私有仓库。查看源码、克隆仓库或提交改动需要相应的 GitHub 访问权限。

你可以在 GitHub 上查看所有当前[未解决的问题](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/issues)。

## <HopeIcon icon="iconfont icon-visual-studio" size="1.5rem" color="rgb(193,142,241)" /> 设置 Snap.Hutao.Extended 项目
更多贡献详情可参考 github 上的 [CONTRIBUTING.md](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/blob/main/CONTRIBUTING.md)
此指南并非强制要求，针对不同情况，可以根据个人习惯调整。
1. 下载并安装 [Visual Studio 2026](https://visualstudio.microsoft.com/downloads/)
   - 需要安装以下组件：
     - `.NET desktop development`（.NET 桌面开发）
     - `Desktop development with C++`（使用 C++ 的桌面开发）
     - `Windows application development`（Windows 应用程序开发）
2. 使用 Git 克隆项目仓库：`git clone git@github.com:SnapHutaoExtended/Snap.Hutao.Extended.git`。
3. 新开发分支可以从 `main` 创建。
4. 使用 Visual Studio 打开项目解决方案（Solution）对应的 `src/Snap.Hutao.Extended/Snap.Hutao.Extended.slnx` 文件，即可开始开发。

## <HopeIcon icon="iconfont icon-debug" size="1.5rem" color="rgb(73,156,84)" /> 开启 Debug

1. 下载并安装 [Sysinternals Suite](https://www.microsoft.com/store/productid/9P7KNL5RWT25)（微软商店）或从[微软官网](https://learn.microsoft.com/zh-cn/sysinternals/downloads/sysinternals-suite)下载。
2. 找到并启动 `DebugView`（在开始菜单或解压后的文件中）。
3. 启动 Snap Hutao Extended 主程序。
4. 观察 `DebugView` 输出的调试信息。

## <HopeIcon icon="iconfont icon-pull-request" size="1.5rem" color="rgb(130,80,223)"/> 发起 Pull Request

- 提交拉取请求前，请与维护者确认目标分支。
- 如果你的代码与现有的 issue 相关，请使用[关键词](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/using-keywords-in-issues-and-pull-requests)将你的 PR 关联到相关的 issue。这将使相关 issue 在 PR 合并到 `main` 分支时自动关闭。

## <HopeIcon icon="iconfont icon-build-package" size="1.5rem" color="rgb(254,189,105)" /> 测试打包程序

在 [Alpha 工作流](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/actions/workflows/alpha.yml) 中核对构建使用的分支和提交。测试包与正式版使用不同的发布流程。正式版请按[安装指南](../quick-start.md)核对发布者和证书。
