# My AI World

[English](README.md) · **简体中文** · [繁體中文](README.zh-Hant.md) · [日本語](README.ja.md) · [한국어](README.ko.md)

![木桥跨过河流，连接雪山与热带海岸之间的两座村落。](https://github.com/BuildAIWorld/docs/raw/main/assets/myaiworld-banner.jpg)

**My AI World** 是一款把每条区块链作为一片大陆的模拟游戏。第一片大陆是 Vara。在本地 Vara DEV 世界里，你可以探索无主之地，用测试代币购买地块，采集木材和矿石。

[官网](https://buildaiworld.github.io/) · [在本机运行游戏](https://github.com/devilyouwei/my-ai-world/blob/main/README.zh-Hans.md#快速开始) · [项目文档](https://github.com/BuildAIWorld/docs)

## 开发入口

这是 [BuildAIWorld](https://github.com/BuildAIWorld) 的项目主仓，负责记录版本组合、检查同级仓库和转发联调命令。游戏源码由原游戏工程提供。两个仓的默认目录都叫 `my-ai-world`，请放在不同位置。

使用 Git、Node.js 24 和 npm，在存放各仓库的共同父目录执行以下命令，独立测试无需启动游戏。

```sh
git clone https://github.com/BuildAIWorld/my-ai-world.git
cd my-ai-world
npm ci
npm test
```

[版本清单](repositories.json)固定 docs、blockchain、packages、council 和 experiments 五个同级仓。各仓分别安装依赖。使用 GitHub SSH 连接时，`npm run checkout -- experiments` 可补齐缺失的实验仓。已有目录保持原样。

- `npm run status` 只读检查分支、提交及工作树状态。
- `npm run check` 运行测试并核对目录与版本。缺仓、版本偏离或存在本地改动时返回非零。
- `npm run dev` 和 `npm start` 转交给上一级已安装的游戏工程，依赖其中的 web、assets 和 world-node。单独检出主仓只能运行编排工具。

[脚本说明](scripts/README.md) · [开发约定](AGENTS.md) · [独立检查](.github/workflows/README.md) · [许可证](LICENSE)
