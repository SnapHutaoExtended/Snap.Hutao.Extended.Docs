---
headerDepth: 2
category: [機能, チュートリアル]
tag: [深境螺旋, 深淵, 深淵データベース]
order: 9
comment: false
description: Snap Hutaoに内蔵されている胡桃データベース機能は、プレイヤーが深境螺旋の挑戦データをアーカイブおよび検索し、包括的な統計分析を提供し、データベースへのデータアップロードをサポートします。
---

# 胡桃データベース / 深淵統計

::: important
この翻訳は Google Gemini モデルによって作成されたものであり、PR による修正を歓迎します。
:::

Snap Hutaoは、主に以下の2つの深境螺旋挑戦統計機能を提供します。

- **分期詳細**：プレイヤーが各期の深境螺旋挑戦データを保存し、個人のデータレビューや統計を容易にします。
- **今期統計**：胡桃データベースにアップロードされたすべてのプレイヤーの深境螺旋データを表示し、プレイヤーにキャラクターとチームの使用に関する参考情報を提供します。
  - 「今期統計」は、プレイヤーが提出した「分期詳細」データに依存します。

::: tabs
== 分期詳細
![personal-record-details](https://img.alicdn.com/imgextra/i4/1797064093/O1CN01ykD0CZ1g6e0sAQMn1_!!1797064093.png_.webp)
== キャラクター使用率
![character-usage-rate](https://img.alicdn.com/imgextra/i1/1797064093/O1CN01dvdsCG1g6e0xyDPo5_!!1797064093.png_.webp)
== キャラクター出場率
![character-held-n-usage-rate](https://img.alicdn.com/imgextra/i2/1797064093/O1CN01Pdv5w01g6e0u1ewov_!!1797064093.png_.webp)
== チーム出場回数
![hutaoapi](https://img.alicdn.com/imgextra/i2/1797064093/O1CN01k1W4tw1g6e0wOyjdf_!!1797064093.png_.webp)
== キャラクター所持率
![character-held-rate](https://img.alicdn.com/imgextra/i3/1797064093/O1CN01bQvukt1g6e0uuU2Fh_!!1797064093.png_.webp)
:::

## 深淵データの表示

::: warning データ範囲の限界
すべての計算は**胡桃データベースにアップロードされたプレイヤーデータ**に基づいており、すべての『原神』プレイヤーの平均データを代表するものではない可能性があり、参考としてのみ利用してください。
:::

::: info データ更新周期

延続版では毎月 16 日の 04:00（UTC+8）に深境螺旋の集計期間が切り替わります。前期の統計は保持されます。今期の記録が届くまでサンプル数はゼロです。
:::

- 左側のメニューバーをクリックして「深境螺旋」ページに進み、「今期統計」タブを選択します。
- データの表示：
  - **キャラクター使用率**：
    - 計算式：キャラクター使用率 = キャラクターが現在の層に出場した回数[^first] / そのキャラクターを所持しているプレイヤーのその層での記録の合計数。
  - **キャラクター出場率**：
    - 計算式：キャラクター出場率 = キャラクターが現在の層に出場した回数[^first-2] / 現在の層の記録の合計数。
  - **キャラクター所持率**：
    - 計算式：キャラクター所持率[^third] = そのキャラクターを所持しているプレイヤー数 / 全プレイヤー数。
  - **チーム出場回数**：チーム編成の出場回数ランキングを表示します。

## 深境螺旋データのアップロード

### Snap Hutaoクライアントを使用する

送信前にゲームアカウントと対象期間をご確認ください。クラウドの利用状況は通行証で確認できます。

1. 左側のメニューバーをクリックして「深境螺旋」ページに進みます。
2. 右上の「データを更新」をクリックして、ツールボックスが最新の個人深境螺旋データを取得していることを確認します。
3. 「データをアップロード」ボタンをクリックしてデータを送信します。

- アップロードには数秒かかる場合があり、完了すると成功メッセージが表示されます。

## データ共有

以下は上流プロジェクトの連携実績です。延続版の集計対象はこのサービスに送信された記録だけです。

<div class="vp-card-container">

```component VPCard
title: Miao-Plugin for Yunzai-Bot
desc: QQロボットMiao-Pluginプラグイン
logo: /images/202312/miao-plugin-logo.webp
link: https://github.com/yoimiya-kokomi/miao-plugin/tree/master
```

```component VPCard
title: 原神ピザ助手
desc: MacOS/iOS版の『原神』ツール
logo: /images/202312/genshin-pizza-helper-logo.webp
link: https://apps.apple.com/cn/app/%E6%8A%AB%E8%90%A8%E5%B0%8F%E5%8A%A9%E6%89%8B/id1635319193
```

```component VPCard
title: Ysin
desc: WeChatミニプログラムYsin
logo: /images/202312/ysin-logo.png
link: https://yuanshen.xin/
```

</div>

[^first]: 現在の層の異なる間で複数回登場する同じキャラクターは、出場回数1回としてカウントされます。

[^first-2]: 現在の層の異なる間で複数回登場する同じキャラクターは、出場回数1回としてカウントされます。

[^third]: そのキャラクターを所持していると、深境螺旋に登場しなくても所持状態としてカウントされます。記録をアップロードすると、全プレイヤー統計にカウントされます。
