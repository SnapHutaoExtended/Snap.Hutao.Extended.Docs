---
category: [オープンソース, 開発]
tag: ["開発", "GitHub"]
icon: iconfont icon-code
order: 3
description: Snap Hutaoは、C#と.NETフレームワークを使用してデスクトップクライアントとサーバーサイドを開発しています。オープンソースコミュニティからのフィードバックを広く受け付けています。コードの貢献にご興味がある場合は、本ページのガイドドキュメントをお読みください。
banner: https://opengraph.snapgenshin.cn/generate?url=https://hut.ao/zh/development/contribute.html
---

# コードの貢献

::: important
この翻訳は Google Gemini モデルによって作成されたものであり、PRによる修正を歓迎します。
:::

Snap Hutaoは、`C#`と`.NET Framework`を使用してデスクトップクライアントとサーバーサイドを開発しています。オープンソースコミュニティからのフィードバックを広く受け付けています。コードの貢献にご興味がある場合は、本ページのガイドドキュメントをお読みください。

Snap Hutao Extended のソースコードは非公開です。ソースへのリンクを開く場合や、リポジトリのクローン、変更の提出には GitHub のアクセス権が必要です。

現在のすべての[未解決の問題](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/issues)はGitHubで確認できます。

## <HopeIcon icon="iconfont icon-visual-studio" size="1.5rem" color="rgb(193,142,241)" /> Snap.Hutao プロジェクトの設定
より詳細な貢献情報については、GitHubの[CONTRIBUTING.md](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/blob/main/CONTRIBUTING.md)を参照してください。
このガイドは必須ではありません。状況に応じて個人の習慣に合わせて調整できます。
1. [Visual Studio 2026](https://visualstudio.microsoft.com/downloads/)をダウンロードしてインストールします。
   - 次のコンポーネントをインストールする必要があります。
     - `.NET desktop development` (.NET デスクトップ開発)
     - `Desktop development with C++` (C++ を使用したデスクトップ開発)
     - `Windows application development` (Windows アプリケーション開発)
2. Gitを使用してプロジェクトリポジトリをクローンします：`git clone git@github.com:SnapHutaoExtended/Snap.Hutao.Extended.git`。
3. 新しい開発ブランチは `main` から作成できます。
4. Visual Studio を使用して、対応する `src/Snap.Hutao.Extended/Snap.Hutao.Extended.slnx` ファイルでプロジェクトソリューションを開くと、開発を開始できます。

## <HopeIcon icon="iconfont icon-debug" size="1.5rem" color="rgb(73,156,84)" /> デバッグの開始

1. [Sysinternals Suite](https://www.microsoft.com/store/productid/9P7KNL5RWT25)（Microsoft Store）からダウンロードしてインストールするか、[Microsoft公式サイト](https://learn.microsoft.com/zh-cn/sysinternals/downloads/sysinternals-suite)からダウンロードします。
2. `DebugView` を見つけて起動します (スタートメニューまたは解凍されたファイル内)。
3. Snap Hutao メインプログラムを起動します。
4. `DebugView` の出力するデバッグ情報を確認します。

## <HopeIcon icon="iconfont icon-pull-request" size="1.5rem" color="rgb(130,80,223)"/> プルリクエストの発行

- プルリクエストを作成する前に、対象ブランチをメンテナーに確認してください。
- あなたのコードが既存のissueに関連する場合は、[キーワード](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/using-keywords-in-issues-and-pull-requests)を使用して、あなたのPRを関連するissueに関連付けてください。これにより、PRが `main` ブランチにマージされたときに、関連するissueが自動的に閉じられます。

## <HopeIcon icon="iconfont icon-build-package" size="1.5rem" color="rgb(254,189,105)" /> テストパッケージングプログラム

[Alpha ワークフロー](https://github.com/SnapHutaoExtended/Snap.Hutao.Extended/actions/workflows/alpha.yml)でビルド対象のブランチとコミットを確認してください。テストビルドと正式版では配布手順が異なります。正式版をインストールする際は、[インストールガイド](../quick-start.md)で発行元と証明書を確認してください。
