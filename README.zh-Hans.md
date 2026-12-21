# My AI World

[English](README.md) · **简体中文** · [繁體中文](README.zh-Hant.md) · [日本語](README.ja.md) · [한국어](README.ko.md)

![木桥跨过河流，连接雪山与热带海岸之间的两座村落。](https://github.com/BuildAIWorld/docs/raw/main/assets/myaiworld-banner.jpg)

**My AI World** 是一场有趣的思想实验，也是一款充满乐趣的游戏。我们旨在通过 AI 与区块链构建一个真正的元宇宙（数字世界），模拟现实世界的生产、经济与社会运行机制。

**My AI World** 首发支持 **[Vara Network](https://vara.network/)**。在这个世界里，每条区块链对应一块大陆。**Vara** 将成为我们的第一块大陆，玩家将在这里创造属于自己的世界。**Vara** 从一片没有国家和国界的土地开始。玩家无需护照就能探索、购地和采集资源。未来，居民还可以共同建立国家。

[官网](https://buildaiworld.github.io/) · [在本机运行游戏](#game) · [项目文档](https://github.com/BuildAIWorld/docs)

## 世界观

- **AI 驱动项目开发** — 整个项目完全由 AI（**OpenAI Codex**）开发。
- **区块链构建世界的基础设施** — 世界的经济体系、资产确权、交易结算与社会治理均建立在去中心化的区块链网络之上。
- **AI 为世界创造生产力** — 世界中的资源与资产均由 AI 创造，玩家可以通过自然语言设计和定制自己的数字资产。
- **人类负责世界的设计与决策** — 开发者设计世界的规则，玩家决定如何生活、创造与交易。人类负责想象与决策，AI 负责生产与执行。

**人类定义世界，AI 创造世界，区块链治理世界。**

**当前可在本地 Vara DEV 体验[无主之地](http://127.0.0.1:3001/vara)。** 这里尚无国家管辖，玩家已经可以拥有私人土地。上面的世界观描述了游戏的完整愿景。

## 开发入口

请从空的共同父目录开始，使用 Node 24.18.0、npm 11.16.0。以下命令通过 HTTPS 获取四个公开游戏仓。game-build 存储本地开发链数据，请保留在各仓之外。

使用 Git、Node.js 24 和 npm，在存放各仓库的共同父目录执行以下命令，独立测试无需启动游戏。

```sh
git clone https://github.com/BuildAIWorld/my-ai-world.git
cd my-ai-world
npm ci
npm test
```

<a id="game"></a>

## 在本机运行游戏

```sh
npm run checkout:game
npm run setup:game -- "$PWD/../game-build"
npm run check:game
export VARA_PACKAGE="$PWD/../game-build/vara"
npm start
```

打开 [Vara DEV](http://127.0.0.1:3001/vara)。首次启动会下载并校验 Gear。新链需另行[部署创世程序](https://github.com/BuildAIWorld/blockchain/tree/main/vara)才能游玩。以后设置 VARA_PACKAGE 后执行 `npm start` 即可。开发模式用 `npm run dev`，端口 5173。

[版本清单](repositories.json)固定 docs、blockchain、packages、council、experiments、assets、world-node 和 web 八个同级仓。各仓分别安装依赖。使用 GitHub SSH 连接时，`npm run checkout -- experiments` 可补齐缺失的实验仓。已有目录保持原样。

- `npm run status` 只读检查分支、提交及工作树状态。
- `npm run check` 运行测试并核对目录与版本。缺仓、版本偏离或存在本地改动时返回非零。

[脚本说明](scripts/README.md) · [开发约定](AGENTS.md) · [独立检查](.github/workflows/README.md) · [许可证](LICENSE)
