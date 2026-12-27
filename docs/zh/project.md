---
headerDepth: 2
category: [公告, 项目, 功能]
comment: false
icon: iconfont icon-workingDirectory
order: 6
description: 胡桃非官方延续版（HutaoUE）由 SnapHutaoExtended 独立维护，提供游戏启动、祈愿记录、成就管理和实时便笺等功能。
---

# 项目说明

**胡桃非官方延续版（HutaoUE）** 由 SnapHutaoExtended 基于胡桃工具箱和胡桃重制版独立维护，与 DGP Studio 和重制版团队没有隶属关系。开始菜单、窗口和安装器中显示的名称为「胡桃延续版」。

[保留账号和数据库](/zh/advanced/msix-migration) · [源码与仓库](/zh/development/repositories) · [贡献指南](/zh/development/contribute)

## 胡桃能解决的原神桌面端缺陷

|         功能         | 移动端                    | 桌面端                   | 胡桃的方案                                                            |
| :------------------: | ------------------------- | ------------------------ | --------------------------------------------------------------------- |
|   **游戏账号切换**   | 已登录的账号会被记录      | 注销后账号不会被记录     | [高级启动器 - 账号切换](features/game-launcher.md#账号保存)           |
|    **服务器切换**    | 无                        | 无                       | [高级启动器 - 服务器切换](features/game-launcher.md)                  |
|   **祈愿记录导出**   | 无                        | 无                       | [祈愿记录导出](features/wish-export.md)                               |
|     **每日签到**     | 米游社客户端              | 仅国际服用户可在网页签到 | [账号面板 - 签到](features/mhy-account-switch.md)                     |
|     **实时便笺**     | 米游社客户端              | 无                       | [实时便笺](features/real-time-notes.md)                               |
| **派遣完成通知推送** | 通过移动端游戏推送通知    | 无                       | [实时便笺推送消息](features/real-time-notes.md)                       |
|   **深渊数据查询**   | 米游社客户端              | 仅国际服用户可在网页查询 | [深境螺旋](features/hutao-API.md)                                     |
|     **养成计划**     | 米游社客户端              | 仅国际服用户可在网页使用 | [养成计划](features/develop-plan.md#养成计划)                         |
|   **Discord 状态**   | 无                        | 国际服客户端可用         | [高级启动器 - Discord Activity](features/game-launcher.md#高级启动器) |

## 完整功能一览

- [游戏内公告及倒计时](features/dashboard.md)
- [米哈游论坛多账号登录支持](features/mhy-account-switch.md)
  - 支持以网页登录和输入 Cookie 的方式登录米游社和 HoYoLAB
  - 支持签到奖励
  - 支持自动签到
- [高级启动器](features/game-launcher.md)
  - 服务器切换
  - 游戏账号切换
  - 自定义游戏帧率（停止支持）
  - 游戏补丁包下载
  - 自定义游戏启动参数
  - 自定义应用启动
  - 延迟启动
- [祈愿记录管理](features/wish-export.md)
  - 从游戏数据中一键更新数据
  - 导入 / 导出 UIGF 祈愿数据文件
  - 祈愿活动计时
  - 祈愿活动历史查询
  - 全局祈愿数据统计（暂时停止支持）
- [成就管理](features/achievements.md)
  - 从游戏数据中刷新数据（正在寻找解决方案）
  - 导入/导出 UIAF 数据文件
- [实时便笺](features/real-time-notes.md)
  - 支持多账号实时便笺
  - 自定义刷新间隔
  - Windows 原生通知推送
- [我的角色](features/character-data.md)
  - 支持多数据源同步数据
  - 导出我的角色数据至剪贴板
- [深境螺旋/幻想真境剧诗](features/hutao-API.md)
  - 每期怪物和渊月祝福详情
  - 同步深境螺旋分详情战斗数据
  - 胡桃深渊数据库（暂时停止支持）
    - 角色使用率
    - 角色出场率
    - 队伍出场统计
    - 角色持有率
- [养成计划](features/develop-plan.md)
  - 支持从实时数据和 WIKI 数据创建角色和武器养成计划
  - 支持多计划存档
- WIKI 数据
  - [角色资料](features/character-wiki.md)
  - [武器资料](features/weapon-wiki.md)
  - [怪物资料](features/monster-wiki.md)
- [胡桃账号系统](features/hutao-settings.md#胡桃帐号)
  - 祈愿数据备份
  - 祈愿统计预测
