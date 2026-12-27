---
title: "ソースコードとリポジトリ"
order: 0
comment: false
---

# ソースコードとリポジトリ

Snap Hutao Unofficial Extended（HutaoUE）は [SnapHutaoExtended](https://github.com/SnapHutaoExtended) が独自に保守しています。Windows クライアント、インストーラー、公開 API、クラウドサービス、本サイトのソースコードを公開しています。

[インストーラーをダウンロード](/jp/download) · [クライアントのビルド](/jp/development/build) · [開発に参加する](/jp/development/contribute)

## ソースコード

| リポジトリ | 内容 | Issues |
| --- | --- | --- |
| [Snap.Hutao.Extended](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended) | Windows クライアント、プラグイン SDK、メタデータのパッケージ作成ツール | [課題一覧](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/issues) |
| [Snap.Hutao.Extended.Deployment](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Deployment) | Windows インストーラーとサービスの構成例 | [課題一覧](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Deployment/issues) |
| [Snap.Hutao.Extended.API](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.API) | クライアントの更新情報、リソースのリダイレクト、壁紙を提供する API | [課題一覧](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.API/issues) |
| [Snap.Hutao.Extended.Server](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Server) | 胡桃通行証、クラウドサービス、Web フロントエンド | [課題一覧](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Server/issues) |
| [Snap.Hutao.Extended.Docs](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Docs) | 本サイトの 6 言語のドキュメントと VitePress テーマ | [課題一覧](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Docs/issues) |

## データと配布

| リポジトリ | 内容 |
| --- | --- |
| [Snap.Metadata](https://github.com/SnapHutaoExtended/Snap.Metadata) | クライアントとサーバーで使う多言語のゲームメタデータ |
| [Snap.ContentDelivery](https://github.com/SnapHutaoExtended/Snap.ContentDelivery) | 上流のコンテンツ配信プロジェクトのフォーク。ソース、署名付きマニフェスト、サードパーティ製ファイルを収録 |
| [Snap.Hutao.Extended.Static](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Static) | [Releases](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Static/releases/latest) で配布する署名済みインストーラーと MSIX パッケージ |
| [Snap.Hutao.Extended.Pages](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended.Pages) | GitHub Pages で公開するビルド済みのサイト |

## 問題の報告と変更の提案

該当するソースリポジトリの Issues で既存の報告を検索してください。変更を提案する場合は、対象のリポジトリの `main` ブランチにプルリクエストを送ってください。ドキュメントの修正は Docs 内の該当言語の Markdown ファイルに行います。インストールや実行時の問題は[報告ガイド](/jp/statements/bug-report)を参照し、添付ファイルから個人情報と認証情報を削除してください。
