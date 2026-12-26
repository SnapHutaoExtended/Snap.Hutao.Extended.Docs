---
headerDepth: 2
category: [公告, プロジェクト, 機能]
comment: false
icon: iconfont icon-workingDirectory
order: 6
description: Snap Hutao Unofficial Extended（HutaoUE）は、ゲームの起動、祈願履歴、アチーブメント管理、リアルタイムノートをまとめて使えるツールです。SnapHutaoExtended が独自に保守しています。
banner: https://img.alicdn.com/imgextra/i1/1797064093/O1CN01FkOS5H1g6e1z8LCaD_!!1797064093.png
---

# プロジェクト説明

**Snap Hutao Unofficial Extended (HutaoUE)** は、Snap Hutao と Snap Hutao Remastered をもとに SnapHutaoExtended が独自に保守する非公式版です。両開発チームとは別のプロジェクトです。スタートメニュー、ウィンドウ、インストーラーには「Snap Hutao Extended」と表示されます。

[アカウントとデータベースの引き継ぎ](/jp/advanced/msix-migration)

## Snap Hutao Extended が解決する「原神」デスクトップ版の欠点

|              機能              | モバイル版                         | デスクトップ版                                              | Snap Hutao のソリューション                                                                         |
| :----------------------------: | ---------------------------------- | ----------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
|  **フレームレート制限の解除**  | iOS/iPadOS 公式サポート 120FPS     | 最高 60FPS                                                  | [高度なランチャー - インジェクションモジュール](features/game-launcher.md#ゲームフレームレート設定) |
| **ゲームアカウントの切り替え** | ログイン済のアカウントは記録される | ログアウト後、アカウントは記録されない                      | [高度なランチャー - アカウント切り替え](features/game-launcher.md#アカウント保存)                   |
|     **サーバーの切り替え**     | なし                               | なし                                                        | [高度なランチャー - サーバー切り替え](features/game-launcher.md)                                    |
|   **祈願記録のエクスポート**   | なし                               | なし                                                        | [祈願記録のエクスポート](features/wish-export.md)                                                   |
|      **毎日のサインイン**      | miHoYo BBS クライアント            | グローバルサーバーのユーザーのみ Web サイトでサインイン可能 | [アカウントパネル - サインイン](features/mhy-account-switch.md)                                     |
|      **リアルタイム付箋**      | miHoYo BBS クライアント            | なし                                                        | [リアルタイム付箋](features/real-time-notes.md)                                                     |
|    **派遣完了通知プッシュ**    | モバイル版ゲームプッシュ通知       | なし                                                        | [リアルタイム付箋プッシュ通知](features/real-time-notes.md)                                         |
|     **深境螺旋データ照会**     | miHoYo BBS クライアント            | グローバルサーバーのユーザーのみ Web サイトで照会可能       | [深境螺旋](features/hutao-API.md)                                                                   |
|          **育成計画**          | miHoYo BBS クライアント            | グローバルサーバーのユーザーのみ Web サイトで使用可能       | [育成計画](features/develop-plan.md#育成計画)                                                       |
|     **Discord ステータス**     | なし                               | グローバルサーバークライアントで利用可能                    | [高度なランチャー - Discord Activity](features/game-launcher.md#高度なランチャー)                   |

## プロジェクトリソース

- [GitHub コードリポジトリ](https://github.com/DGP-Studio/Snap.Hutao)
- [Crowdin ローカライズ翻訳](https://translate.snaphutaorp.org/)
- [Snap Hutao ユーザーコミュニティ](community.md)

## 完全な機能一覧

- [ゲーム内のお知らせとカウントダウン](features/dashboard.md)
- [miHoYo フォーラムの複数アカウントログインサポート](features/mhy-account-switch.md)
  - Web ログインおよび Cookie 入力による miHoYo BBS および HoYoLAB へのログインをサポート
  - サインイン報酬をサポート
- [高度なランチャー](features/game-launcher.md)
  - サーバーの切り替え
  - ゲームアカウントの切り替え
  - カスタムゲームフレームレート
  - ゲームパッチのダウンロード
  - カスタムゲーム起動パラメータ
- [祈願記録管理](features/wish-export.md)
  - ゲームデータからワンクリックでデータを更新
  - UIGF 祈願データファイルをインポート/エクスポート
  - 祈願イベントタイマー
  - 祈願イベント履歴の照会
  - グローバル祈願データ統計
- [アチーブメント管理](features/achievements.md)
  - ゲームデータからデータを更新
  - UIAF データファイルをインポート/エクスポート
- [リアルタイム付箋](features/real-time-notes.md)
  - 複数アカウントのリアルタイム付箋をサポート
  - カスタム更新間隔
  - Windows ネイティブ通知プッシュ
- [自分のキャラクター](features/character-data.md)
  - 複数のデータソースからのデータ同期をサポート
  - 自分のキャラクターデータをクリップボードにエクスポート
- [深境螺旋/幻想真境劇詩](features/hutao-API.md)
  - 各期のモンスターと淵月の祝福の詳細
  - 深境螺旋の部門詳細戦闘データを同期
  - Snap Hutao 深淵データベース
    - キャラクター使用率
    - キャラクター登場率
    - チーム登場統計
    - キャラクター所持率
- [育成計画](features/develop-plan.md)
  - リアルタイムデータおよび WIKI データからキャラクターと武器の育成計画を作成することをサポート
  - 複数計画のアーカイブをサポート
- WIKI データ
  - [キャラクター情報](features/character-wiki.md)
  - [武器情報](features/weapon-wiki.md)
  - [モンスター情報](features/monster-wiki.md)
- [Snap Hutao アカウントシステム](features/hutao-settings.md#胡桃アカウント)
  - 祈願データバックアップ
  - 祈願統計予測
