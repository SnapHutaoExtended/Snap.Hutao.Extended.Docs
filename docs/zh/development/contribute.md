---
category: [开源, 开发]
tag: ["开发", "GitHub"]
icon: iconfont icon-code
order: 3
description: "为胡桃延续版提交代码和文档修改。"
---

# 贡献你的代码

在[源码与仓库](/zh/development/repositories)找到要修改的项目。请先查看该仓库已有的议题，再从 `main` 创建分支，完成修改和验证后向同一仓库提交拉取请求。

[客户端源码](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended) · [构建与验证客户端](/zh/development/build) · [技术栈与特别感谢](/zh/development/credits)

## <HopeIcon icon="iconfont icon-visual-studio" size="1.5rem" color="rgb(193,142,241)" /> 设置 Snap.Hutao.Extended 项目
更多贡献详情可参考 github 上的 [CONTRIBUTING.md](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/blob/main/CONTRIBUTING.md)
此指南并非强制要求，针对不同情况，可以根据个人习惯调整。
1. 下载并安装 [Visual Studio 2026](https://visualstudio.microsoft.com/downloads/)
   - 需要安装以下组件：
     - `.NET desktop development`（.NET 桌面开发）
     - `Desktop development with C++`（使用 C++ 的桌面开发）
     - `Windows application development`（Windows 应用程序开发）
2. 使用 Git 克隆项目仓库：`git clone https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.git`。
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

[构建与验证客户端](/zh/development/build) · [安装与更新](/zh/quick-start)
