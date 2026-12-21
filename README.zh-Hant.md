# My AI World

[English](README.md) · [简体中文](README.zh-Hans.md) · **繁體中文** · [日本語](README.ja.md) · [한국어](README.ko.md)

![木橋跨過河流，連接雪山與熱帶海岸之間的兩座村落。](https://github.com/BuildAIWorld/docs/raw/main/assets/myaiworld-banner.jpg)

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

## 開發入口

請從空的共同上層目錄開始，使用 Node 24.18.0、npm 11.16.0。以下指令透過 HTTPS 取得四個公開遊戲倉。請保留儲存本機開發鏈資料的 game-build。

使用 Git、Node.js 24 和 npm，從各儲存庫的共同上層目錄執行以下指令。

```sh
git clone https://github.com/BuildAIWorld/my-ai-world.git
cd my-ai-world
npm ci
npm test
```

<a id="game"></a>

## 在本機執行遊戲

```sh
npm run checkout:game
npm run setup:game -- "$PWD/../game-build"
npm run check:game
export VARA_PACKAGE="$PWD/../game-build/vara"
npm start
```

開啟 [Vara DEV](http://127.0.0.1:3001/vara)。首次啟動會下載並驗證 Gear。新鏈需另行[部署創世程式](https://github.com/BuildAIWorld/blockchain/tree/main/vara)才能遊玩。再次啟動時設定 VARA_PACKAGE 後執行 `npm start`。開發模式使用 `npm run dev`，連接埠 5173。

[版本清單](repositories.json)固定八個同層儲存庫的版本。使用 GitHub SSH 連線時，`npm run checkout -- experiments` 可補齊缺少的實驗倉，不會覆寫現有目錄。`npm run status` 只讀檢查，`npm run check` 同時執行測試並核對目錄與版本。

[指令說明](scripts/README.md) · [開發約定](AGENTS.md) · [授權條款](LICENSE)
