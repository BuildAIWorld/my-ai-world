# My AI World

[English](README.md) · [简体中文](README.zh-Hans.md) · **繁體中文** · [日本語](README.ja.md) · [한국어](README.ko.md)

![木橋跨過河流，連接雪山與熱帶海岸之間的兩座村落。](https://github.com/BuildAIWorld/docs/raw/main/assets/myaiworld-banner.jpg)

**My AI World** 是一款將每條區塊鏈視為一片大陸的模擬遊戲。第一片大陸是 Vara。在本機的 Vara DEV 世界中，你可以探索無主之地、用測試代幣購地，並採集木材和礦石。

[官網](https://buildaiworld.github.io/) · [在本機執行遊戲](https://github.com/devilyouwei/my-ai-world/blob/main/README.zh-Hant.md#快速開始) · [專案文件](https://github.com/BuildAIWorld/docs)

## 開發入口

這是 BuildAIWorld 的專案主倉，負責版本管理與跨倉檢查。遊戲原始碼仍由原遊戲專案提供。兩個儲存庫的預設目錄都叫 `my-ai-world`，請放在不同位置。

使用 Git、Node.js 24 和 npm，從各儲存庫的共同上層目錄執行以下指令。

```sh
git clone https://github.com/BuildAIWorld/my-ai-world.git
cd my-ai-world
npm ci
npm test
```

[版本清單](repositories.json)固定五個同層儲存庫的版本。使用 GitHub SSH 連線時，`npm run checkout -- experiments` 可補齊缺少的實驗倉，不會覆寫現有目錄。`npm run status` 只讀檢查，`npm run check` 同時執行測試並核對目錄與版本。

`npm run dev` 和 `npm start` 會轉交給上層已安裝的遊戲專案，需有 web、assets 和 world-node。獨立測試無需啟動遊戲。

[指令說明](scripts/README.md) · [開發約定](AGENTS.md) · [授權條款](LICENSE)
