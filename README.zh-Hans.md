# My AI World

[English](README.md) · **简体中文** · [繁體中文](README.zh-Hant.md) · [日本語](README.ja.md) · [한국어](README.ko.md)

![木桥跨过河流，连接雪山与热带海岸之间的两座村落。](https://github.com/BuildAIWorld/docs/raw/main/assets/myaiworld-banner.jpg)

**My AI World** 是一款把每条区块链作为一片大陆的模拟游戏。第一片大陆是 Vara。在本地 Vara DEV 世界里，你可以探索无主之地，用测试代币购买地块，采集木材和矿石。

[官网](https://buildaiworld.github.io/) · [在本机运行游戏](#game) · [项目文档](https://github.com/BuildAIWorld/docs)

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
