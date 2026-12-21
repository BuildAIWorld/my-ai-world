# My AI World

[English](README.md) · [简体中文](README.zh-Hans.md) · [繁體中文](README.zh-Hant.md) · **日本語** · [한국어](README.ko.md)

![雪山と南国の海岸の間で、木の橋が二つの村を結んでいます。](https://github.com/BuildAIWorld/docs/raw/main/assets/myaiworld-banner.jpg)

**My AI World** は、ブロックチェーンを一つの大陸として描くシミュレーションゲームです。最初の大陸は Vara です。ローカルの Vara DEV で未開の土地を探索し、テストトークンで土地を買って木材や鉱石を集められます。

[公式サイト](https://buildaiworld.github.io/) · [ゲームの起動方法](https://github.com/devilyouwei/my-ai-world/blob/main/README.ja.md#クイックスタート) · [ドキュメント](https://github.com/BuildAIWorld/docs)

## 開発を始める

このリポジトリは My AI World の開発の入口です。各リポジトリのバージョンを固定し、開発環境を確認します。ゲーム本体は従来のプロジェクトにあります。どちらも既定のディレクトリ名は `my-ai-world` なので、別々の場所に置いてください。

Git、Node.js 24、npm を用意し、各リポジトリを置く親ディレクトリで実行します。

```sh
git clone https://github.com/BuildAIWorld/my-ai-world.git
cd my-ai-world
npm ci
npm test
```

[バージョン一覧](repositories.json)には五つのリポジトリのコミットが記録されています。`npm run checkout -- experiments` は GitHub SSH 経由で未取得の実験リポジトリだけを取得します。`npm run status` は状態の表示、`npm run check` はテストと構成の確認を行います。

`npm run dev` と `npm start` は、親ディレクトリにあるゲーム本体のコマンドを呼び出します。web、assets、world-node を含むゲームのセットアップが必要です。ツールのテストは単独で実行できます。

[スクリプト](scripts/README.md) · [開発ガイド](AGENTS.md) · [ライセンス](LICENSE)
