---
category: [オープンソース, 開発]
tag:
  [オープンソース, 胡桃データベース, 深淵データベース, Enka, UIGF, データ公開]
icon: iconfont icon-vscode
order: 2
description: "Snap Hutao Extended のサービスと API"
---

::: important
この翻訳はGoogle Geminiモデルによって作成されたものであり、PRによる修正を歓迎します。
:::

# Snap Hutao Extended のサービスと API

[公開 API](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.API) では、パッチ情報の提供、リソースのリダイレクト、Enka プロキシを扱います。[パスポートとクラウドサービス](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Server)ではアカウント、クラウドバックアップ、統計を管理します。

ローカルでのセットアップは「[デプロイ例](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Deployment/blob/main/deploy/README.md)」をご覧ください。サービスごとに設定を分け、認証情報は Git にコミットしないでください。

[ソースコードとリポジトリ](/jp/development/repositories) · [上流プロジェクトのプラットフォーム解説](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Docs/blob/df20605668a2c3f9e89074eba45ef3bff2029775/docs/jp/development/platform.md)

## UIGF 交換可能データ記録

Snap Hutaoプロジェクトは、ユーザーデータが異なるオープンソースツール間で自由に流れることを推進しており、そのために初版の[統一交換可能ガチャ記録標準（UIGF）](https://uigf.org/zh/standards/UIGF.html)を草案しました。

この標準は、現在ますます多くの開発者に認められ、採用されており、継続的に改善されています。

多くの開発者が[UIGF-Org](https://github.com/UIGF-org)オープンソース組織に集まっており、このプラットフォームを通じて開発者とユーザーの交流を促進し、より多くのフィードバックと技術的な進歩を得て、さらに優れた原神オープンソースツールを作成したいと考えています。
