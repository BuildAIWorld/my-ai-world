# My AI World

[English](README.md) · [简体中文](README.zh-Hans.md) · [繁體中文](README.zh-Hant.md) · **日本語** · [한국어](README.ko.md)

![雪山と南国の海岸の間で、木の橋が二つの村を結んでいます。](https://github.com/BuildAIWorld/docs/raw/main/assets/myaiworld-banner.jpg)

**My AI World** は、ブロックチェーンを一つの大陸として描くシミュレーションゲームです。最初の大陸は Vara です。ローカルの Vara DEV で未開の土地を探索し、テストトークンで土地を買って木材や鉱石を集められます。

[公式サイト](https://buildaiworld.github.io/) · [ゲームの起動方法](#game) · [ドキュメント](https://github.com/BuildAIWorld/docs)

## 開発を始める

空の親ディレクトリで Node 24.18.0 と npm 11.16.0 を使用します。以下の手順で公開リポジトリを4つ HTTPS で取得します。ローカルチェーンのデータを保存する game-build は残してください。

Git、Node.js 24、npm を用意し、各リポジトリを置く親ディレクトリで実行します。

```sh
git clone https://github.com/BuildAIWorld/my-ai-world.git
cd my-ai-world
npm ci
npm test
```

<a id="game"></a>

## ゲームの起動方法

```sh
npm run checkout:game
npm run setup:game -- "$PWD/../game-build"
npm run check:game
export VARA_PACKAGE="$PWD/../game-build/vara"
npm start
```

[Vara DEV](http://127.0.0.1:3001/vara) を開きます。初回は Gear を取得して検証します。新しいチェーンで遊ぶには[創世プログラムのデプロイ](https://github.com/BuildAIWorld/blockchain/tree/main/vara)が必要です。次回は VARA_PACKAGE を設定して `npm start` を実行します。開発時は `npm run dev` でポート 5173 を使用します。

[バージョン一覧](repositories.json)には八つのリポジトリのコミットが記録されています。`npm run checkout -- experiments` は GitHub SSH 経由で未取得の実験リポジトリだけを取得します。`npm run status` は状態の表示、`npm run check` はテストと構成の確認を行います。

[スクリプト](scripts/README.md) · [開発ガイド](AGENTS.md) · [ライセンス](LICENSE)
