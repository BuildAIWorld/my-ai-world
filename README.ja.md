# My AI World

[English](README.md) · [简体中文](README.zh-Hans.md) · [繁體中文](README.zh-Hant.md) · **日本語** · [한국어](README.ko.md)

![雪山と南国の海岸の間で、木の橋が二つの村を結んでいます。](https://github.com/BuildAIWorld/docs/raw/main/assets/myaiworld-banner.jpg)

**My AI World** は、興味深い思考実験であり、遊んで楽しいゲームでもあります。AI とブロックチェーンを通じて、現実の生産活動や経済、社会の仕組みを再現する真のメタバース（デジタル世界）を築くことを目指しています。

**My AI World** が最初に対応するのは **[Vara Network](https://vara.network/)** です。一つのブロックチェーンが一つの大陸に対応します。最初の大陸となる **Vara** で、プレイヤーは自分たちの世界を築いていきます。**Vara** には最初、国も国境もありません。パスポートがなくても探索や土地の購入、資源採取ができます。将来は住民が力を合わせて国を建てられるようになります。

[公式サイト](https://buildaiworld.github.io/) · [ゲームの起動方法](#game) · [ドキュメント](https://github.com/BuildAIWorld/docs)

## 世界観

- **AI がプロジェクトの開発を担う** — プロジェクトの開発はすべて AI（**OpenAI Codex**）が手がけています。
- **ブロックチェーンが世界の基盤を築く** — 分散型のブロックチェーンネットワークが、経済の仕組み、資産の所有権の確定、取引の決済、社会のガバナンスを支えます。
- **AI が世界の生産を担う** — この世界の資源と資産はすべて AI が生み出します。プレイヤーは自分の言葉でデジタル資産を設計し、好みに合わせて調整できます。
- **人間が世界を設計し、意思決定を行う** — 開発者は世界のルールを設計し、プレイヤーはどう暮らし、何を作り、どう取引するかを決めます。人間が想像力を働かせて判断し、AI が生産と実行を担います。

**人間が世界を定義し、AI が世界を創り、ブロックチェーンが世界を統治する。**

**現在はローカルの Vara DEV で[未領有地](http://127.0.0.1:3001/vara)を体験できます。** まだどの国の管轄にも属していませんが、個人で土地を所有できます。上記の世界観は、ゲームが目指す将来像です。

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
