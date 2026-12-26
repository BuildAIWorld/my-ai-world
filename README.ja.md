# My AI World

<p align="center"><img src="https://github.com/BuildAIWorld/assets/raw/main/system/static/logo.svg" width="78" alt="" /> <img src="https://github.com/BuildAIWorld/assets/raw/main/system/static/wordmark.svg" width="222" alt="My AI World" /></p>

[English](README.md) · [简体中文](README.zh-Hans.md) · [繁體中文](README.zh-Hant.md) · **日本語** · [한국어](README.ko.md)

![雪山と南国の海岸の間で、木の橋が二つの村を結んでいます。](https://github.com/BuildAIWorld/docs/raw/main/assets/myaiworld-banner.jpg)

**Let AI build the World on Blockchain.**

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

<a id="開発を始める"></a>

## クイックスタート

**macOS または Linux**（arm64、x64）で、**Node.js 24**、npm、Git、curl、xz 対応の tar を用意してください。新しいチェーンにコントラクトをデプロイするには、[rustup で安定版の Rust](https://rustup.rs/) と Cargo もインストールします。

空の親ディレクトリで Node 24.18.0 と npm 11.16.0 を使用します。以下の手順で公開リポジトリを4つ HTTPS で取得します。ローカルチェーンのデータを保存する game-build は残してください。

主リポジトリのテストはゲームを起動せずに実行できます。

```sh
git clone https://github.com/BuildAIWorld/my-ai-world.git
cd my-ai-world
npm ci
npm test
```

<a id="game"></a>

## ゲームの起動方法

### 1. ローカルでワールドを起動する

```sh
npm run checkout:game
npm run setup:game -- "$PWD/../game-build"
npm run check:game
export VARA_PACKAGE="$PWD/../game-build/vara"
npm start
```

初回は [Gear 2.2.1](https://github.com/gear-tech/gear/releases/tag/v2.2.1) をダウンロードし、SHA-256 チェックサムを検証してから、ローカルノード、API、Web アプリを起動します。既定の設定では `.env` ファイルもシードフレーズも不要です。

ターミナルを開いたまま [Vara 大陸](http://127.0.0.1:3001/vara)にアクセスし、**Vara DEV** と **TVARA** が表示されることを確認してください。起動できない場合は、ポート 5173、3001、9944 が使用可能か確認してください。

新しいチェーンで遊ぶには[創世プログラムのデプロイ](https://github.com/BuildAIWorld/blockchain/tree/main/vara)が必要です。次回は `VARA_PACKAGE` を設定して `npm start` を実行します。開発時は `npm run dev` でポート 5173 を使用します。

### 2. 創世コントラクトをデプロイする

> 専用のローカル開発チェーンを使用します。デプロイすると blockchain の `vara/sdk/genesisDeployment.ts` が更新されます。クライアントは [game.json](game.json) で固定した SDK を使用します。アドレスやインターフェースの変更時には対応する SDK パッケージでクライアントを再ビルドしてください。サーバーの再起動だけでは反映されません。

チェーンを新しく作成したときやコントラクトを変更したときは、別のターミナルを開き、リポジトリのルートで次のコマンドを実行します。

```sh
rustup target add wasm32v1-none
npm --prefix ../blockchain ci
npm --prefix ../blockchain/vara run genesis
```

大陸全体で使う[未領有地のコントラクト](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/genesis/README.md)をビルドし、同じものがあれば再利用します。[未領有地](http://127.0.0.1:3001/vara)を開き、12 か所の創世拠点を確認してください。ゲストでも閲覧できます。旧版の Aurora と Solara の所有権や所持品は別に管理され、新しいワールドに旧版のコントラクトは不要です。

### 3. 開発用の通貨を受け取ってログインする

メッセージとトランザクションの両方に署名できる Vara 対応のブラウザウォレットを接続します。下の `YOUR_PUBLIC_ADDRESS` を開発用アカウントの**公開アドレス**に置き換えて実行すると、ローカルチェーンで使える 50 TVARA を受け取れます。

```sh
npm --prefix ../blockchain/vara run fund -- YOUR_PUBLIC_ADDRESS
```

ウォレットでログインメッセージに署名します。ログインは無料で、このチェーン上のウォレットアドレスがプレイヤーの識別子です。私有地を含む探索済みの平地で一度だけ 1 TVARA を支払い出生登録すると、土地の購入や探索ができます。登録後は出生地を変更できません。取引ごとに署名が必要です。ネットワーク手数料と最低残高の分を残しておきましょう。

キャラクターの移転時は送信者が 1 TVARA を預託し、受取人が承認すると決済されます。取消・辞退・期限切れの場合は全額返金されます。出生料と移転料の半分はプロジェクトに支払われ、残りは引き出し機能のないコントラクトにロックされます。

最初のターミナルで **Ctrl+C** を押すとサービスが停止します。チェーンのデータは `$VARA_PACKAGE/.local/` に残るので、もう一度 `npm start` を実行すると同じワールドに戻れます。

## ローカル開発版

Web、Council、公式サイトは[ローカル素材 SDK](scripts/README.md#local-client-integration) を共有します。固定版を用意し、対応する 7 プログラムの DEV を 9944 で起動してから、メインリポジトリで `npm run preview:direct` を実行し、[ゲーム](http://127.0.0.1:4177/#/vara) を開きます。game.json の構成と以下の遊び方は旧ワールド向けです。

## Vara DEV の遊び方

### 出発地点を選ぶ

[世界地図](http://127.0.0.1:3001/)から Vara に入り、創世拠点を選びます。地図は実際の座標を表示します。探索済みの区画を選ぶと右上に回転可能な 3D プレビューが現れます。拡大して外縁の `+` を選ぶと探索できます。

最初に開放される範囲は 256 × 256 マスです。ランダムに配置された 12 か所の創世拠点で、それぞれ 3 × 3 マス、合計 **108 マス**が最初から売りに出されています。探索が進むとコントラクトが新しい地域を開放します。土地と資源の総量には大陸全体で上限があります。

### 探索してから購入を決める

**売地を発見すると、一定期間その土地を優先的に購入できます。所有権を得るには別途購入が必要です。** 公共用地は誰でも利用できます。以下は[ローカル開発用コントラクト](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/genesis/README.md)の設定です。ネットワーク手数料は別途かかります。

| 操作 | ローカル開発チェーンのルール |
| --- | --- |
| 探索申請 | 探索済みの土地と辺を共有する区画を 1〜4 マス選び、各マス 0.01 TVARA を前払いします。 |
| ラウンドの精算 | 最初の申請から 8 ブロックの間に最大 8 アカウントが各 1 回参加できます。各マスの発見者は 1 人で、ほかの参加者にはそのマスの探索料が返金されます。 |
| 優先購入 | 新しく見つかった売地は 200 ブロックの間、発見者だけが購入できます。その後は誰でも購入できます。創世拠点の売地に待ち時間はありません。 |
| 購入確定 | 各マス 1 TVARA で、一度に 1〜4 マス購入できます。全件成立するか、全額返金されます。購入を見送っても発見済みの区画の探索料は戻りません。 |

「所有地」で所有する区画と優先購入権を確認できます。再接続後は再申請の前に最新の取引記録を確認してください。探索料の全額と土地の初回販売代金の半額は、将来の焼却に向けてコントラクト内に保留されます。残りの半額はプロジェクトが受け取ります。**DEV ではまだトークンを焼却していません。**

### 区画を訪れ、資源を採取して開墾する

探索済みの土地で「区画に入る」を選びます。上空からの視点と三人称視点を切り替え、隣の土地を確認したり、木や鉱石を選んだりできます。座標を含む URL `/vara/land/<x>/<z>` で区画を共有できます。

- **資源採取**。公共用地や自分の土地で木材か鉱石を 1 回につき 1 単位採取できます。未販売の土地では採取できません。資源は有限で、所持数は Vara 大陸全体でウォレットごとに記録されます。
- **開墾**。標高 1〜3 の所有地で木材 2 単位と鉱石 1 単位を使って土地を整備します。開墾は各区画につき 1 回までです。建築は今後実装予定です。

### オリジナルの設計 · オフライン試作版

```sh
npm run checkout -- experiments
npm --prefix ../experiments ci
```

`npm --prefix ../experiments run blueprint` で[設計図の試作版](https://github.com/BuildAIWorld/docs/blob/main/experiments/infrastructure/blueprint.md)を試せます。同じデザインのテーブルを 2 台置いた部屋を 214 バイトに符号化し、18 個の直方体で再現します。ゲームとは独立して動作します。

## 今後の予定

> 以下は構想です。ローカル DEV では資金をロックし、トークンの焼却は行いません。 [今後の予定](https://github.com/BuildAIWorld/docs/blob/main/notes/feature-outlook.md#今後の予定)

### 集落から国家へ

- **[建国](https://github.com/BuildAIWorld/docs/blob/main/notes/founding.md)**。住民が共同で憲章に署名して国を建てる構想です。管轄が変わっても、既存の所有権や資源の上限は維持されます。建国の条件は検討中です。
- **[パスポートと市民権](https://github.com/BuildAIWorld/docs/blob/main/requirements/functional/identity/world-passport.md)**。各国が独自のパスポートと通貨を発行し、国庫を管理します。パスポートがあれば国を代表して領土を広げられます。個人の探索は引き続き誰でも可能です。
- **[ガバナンス](https://github.com/BuildAIWorld/docs/blob/main/requirements/functional/governance/fiscal-governance.md)**。民主制の国では、資格のある市民が税制や大統領の報酬について投票します。投票にはステーキングと自国の有効なパスポートの一定期間の保有が必要です。具体的な条件は検討中です。
- **[永続する世界](https://github.com/BuildAIWorld/docs/blob/main/requirements/functional/world/continent.md)**。正式版では世界をリセットせず、創世時に地形と資源の上限を固定し、検証可能にすることを目指します。公開ネットワークでのプレイや Ethereum、BSC などの新大陸は今後の予定です。

### 建築と取引

- **[AI 建築支援](https://github.com/BuildAIWorld/docs/blob/main/requirements/functional/land/phase-b-building.md)**。家や部屋、家具を言葉で説明し、隣接する区画にまたがる設計図をプレビューします。材料費を確認して署名すると建築が始まります。[プレイヤーが運営するノード](https://github.com/BuildAIWorld/docs/blob/main/notes/neighborhood.md)で設計図を共有し、再利用できます。
- **[取引と所有権の移転](https://github.com/BuildAIWorld/docs/blob/main/requirements/functional/land/phase-a-world.md)**。資源や完成品を販売できます。固定された建物は土地と一緒に引き渡し、移動できる品物の所有権は個別に記録します。

### [プレイヤーの経済活動](https://github.com/BuildAIWorld/docs/blob/main/requirements/functional/economy/economy.md)

プレイヤーは大陸のネイティブ通貨（最初は VARA）で AI Token を購入し、モデルの入出力トークン数に応じて AI Token で利用料を支払います。建築や商品の購入には各国の通貨を使います。たとえばテーブルを設計し、集めた木材で作って販売すれば、売り上げを次の創作に使えます。

Vara ではパスポート代、探索料、ネットワーク手数料をネイティブトークンで支払います。新たに発見した区画ごとに徴収する **0.01 VARA** の探索料は全額焼却する計画です。パスポートの発行収入、国有地の売却代金、税収はすべてその国の国庫に入ります。

## 開発ガイド

| コマンド | 用途 |
| --- | --- |
| [experiments](https://github.com/BuildAIWorld/experiments/blob/main/README.md) · `npm --prefix ../experiments run world` | シミュレーションと試作の独立した実行・テスト・ビルド |
| `npm test` | 主リポジトリのスクリプトとディレクトリガイドを検証 |
| `npm run check:game` | 型チェック、ビルド、オフラインテストを実行 |
| `node "$VARA_PACKAGE/node/runtime.mjs" node` | アプリを再起動してもローカルノードを稼働させ続ける |
| `npm --prefix ../blockchain/vara run contract -- --genesis` | 創世コントラクトをテストし、SDK バインディングを生成 |
| `npm --prefix ../blockchain/vara run genesis:test` | 起動中のローカルチェーンに独立したインスタンスを作成し、探索・購入・採取をテスト |
| `npm run check:game` の後に `npm start` | ビルド済みのアプリと API を[ポート 3001](http://127.0.0.1:3001/) で提供 |

[API のヘルスチェック](http://127.0.0.1:3001/api/health)でバックエンドの稼働状況を、[Vara のステータス](http://127.0.0.1:3001/api/networks/vara)で接続先チェーンを確認できます。公開テストネットとメインネットではネットワークの確認とマップの移動のみ可能です。RPC の設定とローカルでのコントラクトテストについては、[ネットワーク設定ガイド](https://github.com/BuildAIWorld/docs/blob/main/development/blockchain/vara/vara.md)と[環境変数の設定例](.env.example)をご覧ください。

[React と Babylon.js のクライアント](https://github.com/BuildAIWorld/web)は [Fastify API](https://github.com/BuildAIWorld/world-node/tree/main/src/api) と [Vara SDK およびコントラクト](https://github.com/BuildAIWorld/blockchain/tree/main/vara)に接続します。[プロトコルの型定義](https://github.com/BuildAIWorld/packages/tree/main/protocol)と[ゲームのルール](https://github.com/BuildAIWorld/packages/tree/main/game-core)は別々の共有パッケージにまとめています。[ワールドノード](https://github.com/BuildAIWorld/world-node)はプレイヤー側のデータ保存を担当します。[アーキテクチャガイド](https://github.com/BuildAIWorld/docs/blob/main/architecture/overview.md)と[設計資料](https://github.com/BuildAIWorld/docs/blob/main/requirements/README.md)は中国語です。

[Website](https://github.com/BuildAIWorld/buildaiworld.github.io) · [Council](https://github.com/BuildAIWorld/council) · [Assets](https://github.com/BuildAIWorld/assets) · [CI](.github/workflows/README.md) · [AGENTS.md](AGENTS.md)

[バージョン一覧](repositories.json)には八つのリポジトリのコミットが記録されています。`npm run checkout -- experiments` は GitHub SSH 経由で未取得の実験リポジトリだけを取得します。`npm run status` は状態の表示、`npm run check` はテストと構成の確認を行います。

[スクリプト](scripts/README.md) · [開発ガイド](AGENTS.md) · [ライセンス](LICENSE)

## 謝辞

最初の大陸を支えるネットワークを提供してくださった [Vara Network](https://vara.network/) のチームとコミュニティに心より感謝します。[Gear のノードとランタイム](https://github.com/gear-tech/gear)のおかげで、ローカルでチェーン全体を動かし、探索から土地の購入、資源採取、開墾までを通してテストできます。

## ライセンス

My AI World は [GNU General Public License バージョン 3 以降（Classpath 例外 2.0 付き）](LICENSE)を採用しています。[Gear のライセンス条件](https://github.com/gear-tech/gear/blob/master/LICENSE)と同じです。

`SPDX-License-Identifier: GPL-3.0-or-later WITH Classpath-exception-2.0`
