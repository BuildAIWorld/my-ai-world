# My AI World

<p align="center"><img src="https://github.com/BuildAIWorld/assets/raw/main/system/static/logo.svg" width="78" alt="" /> <img src="https://github.com/BuildAIWorld/assets/raw/main/system/static/wordmark.svg" width="222" alt="My AI World" /></p>

[English](README.md) · [简体中文](README.zh-Hans.md) · **繁體中文** · [日本語](README.ja.md) · [한국어](README.ko.md)

![木橋跨過河流，連接雪山與熱帶海岸之間的兩座村落。](https://github.com/BuildAIWorld/docs/raw/main/assets/myaiworld-banner.jpg)

**Let AI build the World on Blockchain.**

**My AI World** 是一場有趣的思想實驗，也是一款充滿樂趣的遊戲。我們旨在透過 AI 與區塊鏈建構一個真正的元宇宙（數位世界），模擬現實世界的生產、經濟與社會運作機制。

**My AI World** 首發支援 **[Vara Network](https://vara.network/)**。在這個世界裡，每條區塊鏈對應一塊大陸。**Vara** 將成為我們的第一塊大陸，玩家將在這裡創造屬於自己的世界。**Vara** 從一片沒有國家和國界的土地開始。玩家無需護照就能探索、購地和採集資源。未來，居民還可以共同建立國家。

[官網](https://buildaiworld.github.io/) · [在本機執行遊戲](#game) · [專案文件](https://github.com/BuildAIWorld/docs)

## 世界觀

- **AI 驅動專案開發** — 整個專案完全由 AI（**OpenAI Codex**）開發。
- **區塊鏈建構世界的基礎設施** — 世界的經濟體系、資產所有權的確認、交易結算與社會治理皆建立在去中心化的區塊鏈網路之上。
- **AI 為世界創造生產力** — 世界中的資源與資產皆由 AI 創造，玩家可以透過自然語言設計並自訂自己的數位資產。
- **人類負責世界的設計與決策** — 開發者設計世界的規則，玩家決定如何生活、創造與交易。人類負責想像與決策，AI 負責生產與執行。

**人類定義世界，AI 創造世界，區塊鏈治理世界。**

**目前可在本機 Vara DEV 體驗[無主之地](http://127.0.0.1:3001/vara)。** 這裡尚無國家管轄，玩家已經可以擁有私人土地。上面的世界觀描述了遊戲的完整願景。

<a id="開發入口"></a>

## 快速開始

開發環境支援 **macOS 或 Linux**（arm64 或 x64）。請準備 **Node.js 24**、npm、Git、curl 和支援 xz 的 tar。首次在新鏈上部署合約時，還需[透過 rustup 安裝穩定版 Rust](https://rustup.rs/) 和 Cargo。

請從空的共同上層目錄開始，使用 Node 24.18.0、npm 11.16.0。以下指令透過 HTTPS 取得四個公開遊戲倉。請保留儲存本機開發鏈資料的 game-build。

主倉獨立測試無需啟動遊戲。

```sh
git clone https://github.com/BuildAIWorld/my-ai-world.git
cd my-ai-world
npm ci
npm test
```

<a id="game"></a>

## 在本機執行遊戲

### 1. 啟動本機世界

```sh
npm run checkout:game
npm run setup:game -- "$PWD/../game-build"
npm run check:game
export VARA_PACKAGE="$PWD/../game-build/vara"
npm start
```

首次執行會下載 [Gear 2.2.1](https://github.com/gear-tech/gear/releases/tag/v2.2.1)，驗證 SHA-256，然後啟動本機節點、API 和網頁應用。預設設定無需 `.env` 檔案或助記詞。

保持終端機執行。打開 [Vara 大陸](http://127.0.0.1:3001/vara)，確認頁面顯示 **Vara DEV** 和 **TVARA**。如果啟動失敗，請檢查 5173、3001 和 9944 連接埠是否可用。

新鏈需另行[部署創世程式](https://github.com/BuildAIWorld/blockchain/tree/main/vara)才能遊玩。再次啟動時設定 `VARA_PACKAGE` 後執行 `npm start`。開發模式使用 `npm run dev`，連接埠 5173。

### 2. 部署創世合約

> 請在隔離的本機開發鏈上操作。部署會寫入區塊鏈倉的 `vara/sdk/genesisDeployment.ts`。用戶端使用 [game.json](game.json) 固定的 SDK。程式位址或介面版本變動後，必須使用相符的 SDK 套件重新建置用戶端，僅重啟服務不會更新用戶端。

新建鏈或修改合約後，另開一個終端機，在儲存庫根目錄執行以下指令。

```sh
rustup target add wasm32v1-none
npm --prefix ../blockchain ci
npm --prefix ../blockchain/vara run genesis
```

腳本會建置或沿用整個大陸共用的[無主之地合約](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/genesis/README.md)。打開[無主之地](http://127.0.0.1:3001/vara)，確認能看到 12 個創世中心。遊客無需登入即可瀏覽。舊版 Aurora 和 Solara 的產權與庫存獨立保存，新世界無需部署舊版合約。

### 3. 領取開發幣並登入

連接相容於 Vara 且支援訊息簽名和交易簽名的瀏覽器錢包。使用開發帳戶，將下方的 `YOUR_PUBLIC_ADDRESS` 替換為該帳戶的**公開地址**，即可領取 50 TVARA，僅限本機鏈使用。

```sh
npm --prefix ../blockchain/vara run fund -- YOUR_PUBLIC_ADDRESS
```

用錢包簽名登入，登入免費。錢包地址就是你在這條鏈上的身分。在已探索的平地登記出生，私人土地也可選。出生地不可更改。登記時一次性支付 1 TVARA，之後即可買地或探索。每筆交易都需單獨簽名，請為網路費和最低餘額預留足夠的 TVARA。

移轉角色由發起方暫付 1 TVARA，簽收後結算，撤銷、拒收或到期全額退回。出生費和移轉費均由專案方收取一半，另一半鎖入無提領功能的合約。

在第一個終端機按 **Ctrl+C** 停止服務。鏈資料保存在 `$VARA_PACKAGE/.local/`，再次執行 `npm start` 即可回到同一個世界。

## 本機開發版

目前 Web、Council 和官網共用[本機素材 SDK](scripts/README.md#local-client-integration)。請先準備鎖定的素材包。在 9944 執行相符的七程式 DEV 後，從主倉執行 `npm run preview:direct`，開啟[獨立遊戲](http://127.0.0.1:4177/#/vara)。上方 game.json 聯合版本與下方玩法說明適用於舊世界。

## 目前玩法 · Vara DEV

### 選擇起點

從[世界地圖](http://127.0.0.1:3001/)進入 Vara，選擇一個創世中心。全螢幕地圖按真實座標顯示。點擊已探索地塊可查看右上角的 3D 預覽，拖動預覽可以旋轉。拉近地圖，選擇邊緣的 `+` 向外探索。

首期開放 256 × 256 格。12 個隨機分布的創世中心各揭曉 3 × 3 格，共 **108 格**，全部直接開放購買。隨著探索推進，合約會自動開放更多區域。整個大陸的土地和資源都有總量上限。

### 先探索，再決定是否購地

**發現可售地，獲得的是限時優先購買權。購地成功後才取得產權。** 公共地始終向所有人開放。下表僅列出[本機開發合約](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/genesis/README.md)的參數，網路費另計。

| 操作 | 本機開發鏈規則 |
| --- | --- |
| 登記探索 | 每次選擇 1–4 格，每格都要與此前已揭曉的地塊共邊。每格預付 0.01 TVARA。 |
| 競探結算 | 首筆登記開啟 8 個區塊的登記期。每輪最多 8 個帳戶，每個帳戶限登記一次。每格選出一名發現者，其餘參與者收到該格探索費退款。 |
| 優先購地 | 新揭曉的可售地在 200 個區塊內僅限發現者購買，到期後向所有人開放。創世待售地無需等待。 |
| 確認購地 | 每格 1 TVARA，每次可買 1–4 格，整批成交或全額退款。放棄購買不會退還已成功探索的費用。 |

在「我的土地」查看名下地塊和優先購買權。斷線重連後，先查最近一次交易收據再決定是否重試。合約將全部探索費和一半土地首售款鎖存待銷毀，另一半首售款支付給項目方。**開發鏈上尚未實際銷毀代幣。**

### 進入地塊、採集與開荒

選擇已揭曉地塊，點擊「進入地塊」。你可以在俯瞰和第三人稱漫遊之間切換，查看相鄰土地，點選樹木或礦石。透過座標連結 `/vara/land/<x>/<z>` 可以分享地塊。

- **採集**。在公共地或自有土地上，每次可採集 1 單位木材或礦石。待售地禁止採集。資源有限，庫存按錢包在整個 Vara 大陸統一記帳。
- **開荒**。在海拔 1–3 的自有地塊上，消耗 2 單位木材和 1 單位礦石即可完成整備。每格只能開荒一次。建造功能仍在規劃中。

### 自訂設計 · 離線原型

```sh
npm run checkout -- experiments
npm --prefix ../experiments ci
```

執行 `npm --prefix ../experiments run blueprint` 體驗[藍圖原型](https://github.com/BuildAIWorld/docs/blob/main/experiments/infrastructure/blueprint.md)。範例用 214 位元組記錄一個房間和兩張同款桌子，再用 18 個長方體還原場景。該實驗獨立於遊戲執行。

## 規劃中的功能

> 以下為設計目標。本機 DEV 僅鎖存資金，不執行銷毀。 [規劃中的功能](https://github.com/BuildAIWorld/docs/blob/main/notes/feature-outlook.md#規劃中的功能)

### 從聚落到國家

- **[共同建國](https://github.com/BuildAIWorld/docs/blob/main/notes/founding.md)**。居民可以聯署建國章程。建國改變行政管轄，原有產權和資源上限保持不變。具體成立條件仍在討論。
- **[護照與公民身分](https://github.com/BuildAIWorld/docs/blob/main/requirements/functional/identity/world-passport.md)**。各國將發行自己的護照和貨幣，管理獨立國庫。持照者可代表國家拓疆，普通探索仍對所有人開放。
- **[社會治理](https://github.com/BuildAIWorld/docs/blob/main/requirements/functional/governance/fiscal-governance.md)**。民主國家的合格公民可投票決定稅收和總統薪酬。投票需要質押，並持有本國有效護照達到規定時長。具體門檻待定。
- **[持續演進的世界](https://github.com/BuildAIWorld/docs/blob/main/requirements/functional/world/continent.md)**。正式世界計畫永久保留進度，創世時鎖定可驗證的地貌和資源上限。公共網路玩法及 Ethereum、BSC 等新大陸尚未開放。

### 建造與交易

- **[AI 輔助建造](https://github.com/BuildAIWorld/docs/blob/main/requirements/functional/land/phase-b-building.md)**。用自然語言描述房屋、房間或家具，在相鄰地塊上預覽藍圖，核對材料成本後簽名建造。可透過[玩家執行的世界節點](https://github.com/BuildAIWorld/docs/blob/main/notes/neighborhood.md)分享可重複使用的設計。
- **[資產交易與產權轉移](https://github.com/BuildAIWorld/docs/blob/main/requirements/functional/land/phase-a-world.md)**。玩家可以出售資源和成品。固定建築隨土地一並交付，可移動物品獨立記錄產權。

### [玩家經濟](https://github.com/BuildAIWorld/docs/blob/main/requirements/functional/economy/economy.md)

玩家用所在大陸的原生幣（首發 VARA）購買 AI Token，按模型實際輸入和輸出用量支付 AI Token。建造和商品交易使用國家貨幣。例如，你可以設計一張桌子，用採集的木材製作，賣出後用所得資助下一次創作。

在 Vara 大陸，護照費、探索費和網路費將用原生代幣支付。按設計，每成功揭曉一格收取的 **0.01 VARA** 探索費將全額銷毀。各國的護照收入、政府售地收入和稅收全部進入本國國庫。

## 開發指南

| 指令 | 用途 |
| --- | --- |
| [experiments](https://github.com/BuildAIWorld/experiments/blob/main/README.md) · `npm --prefix ../experiments run world` | 獨立執行、測試和建置的模擬實驗與原型 |
| `npm test` | 測試主倉腳本並檢查主倉目錄說明 |
| `npm run check:game` | 檢查型別、建置專案並執行離線測試 |
| `node "$VARA_PACKAGE/node/runtime.mjs" node` | 單獨啟動本機節點，重新啟動應用程式時保持節點執行 |
| `npm --prefix ../blockchain/vara run contract -- --genesis` | 測試創世合約並生成 SDK 綁定 |
| `npm --prefix ../blockchain/vara run genesis:test` | 在執行中的本機鏈上使用獨立實例測試探索、購地與採集 |
| `npm run check:game` 後執行 `npm start` | 在[連接埠 3001](http://127.0.0.1:3001/) 提供建置後的應用程式與 API |

透過 [API 健康檢查](http://127.0.0.1:3001/api/health)確認後端可用，透過 [Vara 狀態](http://127.0.0.1:3001/api/networks/vara)查看目前連接的鏈。公共測試網和主網目前僅支援網路檢查和地圖導航。RPC 設定和本機合約測試步驟見[網路設定指南](https://github.com/BuildAIWorld/docs/blob/main/development/blockchain/vara/vara.md)和[環境變數範例](.env.example)。

[React 與 Babylon.js 用戶端](https://github.com/BuildAIWorld/web)連接 [Fastify API](https://github.com/BuildAIWorld/world-node/tree/main/src/api) 和 [Vara SDK 與合約](https://github.com/BuildAIWorld/blockchain/tree/main/vara)。[協議型別](https://github.com/BuildAIWorld/packages/tree/main/protocol)和[遊戲規則](https://github.com/BuildAIWorld/packages/tree/main/game-core)分別放在獨立的共用套件中。[世界節點](https://github.com/BuildAIWorld/world-node)負責玩家端儲存。更多細節見[架構指南](https://github.com/BuildAIWorld/docs/blob/main/architecture/overview.md)和[設計文件](https://github.com/BuildAIWorld/docs/blob/main/requirements/README.md)（中文）。

[Website](https://github.com/BuildAIWorld/buildaiworld.github.io) · [Council](https://github.com/BuildAIWorld/council) · [Assets](https://github.com/BuildAIWorld/assets) · [CI](.github/workflows/README.md) · [AGENTS.md](AGENTS.md)

[版本清單](repositories.json)固定八個同層儲存庫的版本。使用 GitHub SSH 連線時，`npm run checkout -- experiments` 可補齊缺少的實驗倉，不會覆寫現有目錄。`npm run status` 只讀檢查，`npm run check` 同時執行測試並核對目錄與版本。

[指令說明](scripts/README.md) · [開發約定](AGENTS.md) · [授權條款](LICENSE)

## 致謝

特別感謝 [Vara Network](https://vara.network/) 團隊和社群為我們的第一塊大陸提供區塊鏈網路。借助 [Gear 節點和執行環境](https://github.com/gear-tech/gear)，我們可以在本機執行完整的鏈，測試從探索、購地到採集和開荒的全過程。

## 授權條款

My AI World 採用 [GNU 通用公共授權條款第 3 版或更高版本（含 Classpath 例外 2.0）](LICENSE)，與 [Gear 的授權條款](https://github.com/gear-tech/gear/blob/master/LICENSE)一致。

`SPDX-License-Identifier: GPL-3.0-or-later WITH Classpath-exception-2.0`
