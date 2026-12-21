# My AI World

[English](README.md) · [简体中文](README.zh-Hans.md) · **繁體中文** · [日本語](README.ja.md) · [한국어](README.ko.md)

![木橋跨過河流，連接雪山與熱帶海岸之間的兩座村落。](https://github.com/BuildAIWorld/docs/raw/main/assets/myaiworld-banner.jpg)

**My AI World** 是一款將每條區塊鏈視為一片大陸的模擬遊戲。第一片大陸是 Vara。在本機的 Vara DEV 世界中，你可以探索無主之地、用測試代幣購地，並採集木材和礦石。

[官網](https://buildaiworld.github.io/) · [在本機執行遊戲](#game) · [專案文件](https://github.com/BuildAIWorld/docs)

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
