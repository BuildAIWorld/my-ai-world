# My AI World

<p align="center"><img src="https://github.com/BuildAIWorld/assets/raw/main/system/static/logo.svg" width="78" alt="" /> <img src="https://github.com/BuildAIWorld/assets/raw/main/system/static/wordmark.svg" width="222" alt="My AI World" /></p>

[English](README.md) · **简体中文** · [繁體中文](README.zh-Hant.md) · [日本語](README.ja.md) · [한국어](README.ko.md)

![木桥跨过河流，连接雪山与热带海岸之间的两座村落。](https://github.com/BuildAIWorld/docs/raw/main/assets/myaiworld-banner.jpg)

**Let AI build the World on Blockchain.**

**My AI World** 是一场有趣的思想实验，也是一款充满乐趣的游戏。我们旨在通过 AI 与区块链构建一个真正的元宇宙（数字世界），模拟现实世界的生产、经济与社会运行机制。

**My AI World** 首发支持 **[Vara Network](https://vara.network/)**。在这个世界里，每条区块链对应一块大陆。**Vara** 将成为我们的第一块大陆，玩家将在这里创造属于自己的世界。**Vara** 从一片没有国家和国界的土地开始。玩家无需护照就能探索、购地和采集资源。未来，居民还可以共同建立国家。

[官网](https://buildaiworld.github.io/) · [在本机运行游戏](#game) · [项目文档](https://github.com/BuildAIWorld/docs) · [Agent Token 论文](https://github.com/BuildAIWorld/paper-agent-token)

## 世界观

- **AI 驱动项目开发** — 整个项目完全由 AI（**OpenAI Codex**）开发。
- **区块链构建世界的基础设施** — 世界的经济体系、资产确权、交易结算与社会治理均建立在去中心化的区块链网络之上。
- **AI 为世界创造生产力** — 世界中的资源与资产均由 AI 创造，玩家可以通过自然语言设计和定制自己的数字资产。
- **人类负责世界的设计与决策** — 开发者设计世界的规则，玩家决定如何生活、创造与交易。人类负责想象与决策，AI 负责生产与执行。

**人类定义世界，AI 创造世界，区块链治理世界。**

**当前可在本地 Vara DEV 体验[无主之地](http://127.0.0.1:4177/#/vara)。** 这里尚无国家管辖，玩家已经可以拥有私人土地。上面的世界观描述了游戏的完整愿景。

<a id="开发入口"></a>

## 快速开始

开发环境支持 **macOS 或 Linux**（arm64 或 x64）。请准备 **Node.js 24**、npm、Git、curl 和支持 xz 的 tar。首次在新链上部署合约时，还需[通过 rustup 安装稳定版 Rust](https://rustup.rs/) 和 Cargo。

在空的共同父目录中使用 Node 24.18.0 与 npm 11.16.0。以下命令通过 HTTPS 获取四个公开仓。

主仓独立测试无需启动游戏。

```sh
git clone https://github.com/BuildAIWorld/my-ai-world.git
cd my-ai-world
npm ci
npm test
```

<a id="game"></a>

## 在本机运行游戏

### 1. 启动本地世界

复用 9944 上唯一的本地 Gear DEV 和[已核验的十一程序世界](https://github.com/BuildAIWorld/blockchain/tree/main/vara#local-foundation-clients)。新链需要对应的合约部署及已发布的 SDK 绑定。预览前会校验世界，请保持节点运行，仅使用开发账户。

```sh
npm run checkout:game
npm run setup:game -- "$PWD/../game-build"
npm run check:game
npm run preview:direct
```

打开[游戏](http://127.0.0.1:4177/#/vara)。Ctrl+C 只关闭预览，DEV 继续运行。[项目议事厅](scripts/README.md#standalone-game)读取同一世界。当前应用从 npm 安装锁定版本，game.json 的归档仅供历史检出使用。

### 2. 领取开发币并登录

连接兼容 Vara 且支持消息签名和交易签名的浏览器钱包。使用开发账户，将下方的 `YOUR_PUBLIC_ADDRESS` 替换为该账户的**公开地址**，即可领取 50 TVARA，仅限本地链使用。

```sh
npm --prefix ../blockchain ci --ignore-scripts
npm --prefix ../blockchain/vara run fund -- YOUR_PUBLIC_ADDRESS
```

用钱包签名登录，登录免费。钱包地址就是你在这条链上的身份。在已探索的平地登记出生，私人土地也可选。出生地不可更改。登记时一次性支付 1 TVARA，之后即可买地或探索。每笔交易都需单独签名，请为网络费和最低余额预留足够的 TVARA。

转移角色由发起方暂付 1 TVARA，签收后结算，撤销、拒收或到期全额退回。出生费和转移费均由项目方收取一半，另一半锁入无提现入口的合约。

## 当前玩法 · Vara DEV

### 选择起点

从[世界地图](http://127.0.0.1:4177/#/vara)进入 Vara，选择一个创世中心。全屏地图按真实坐标显示。点已探索地块可查看右上角的 3D 预览，拖动预览可以旋转。拉近地图，选择边缘的 `+` 向外探索。

首期开放 256 × 256 格。12 个随机分布的创世中心各揭晓 3 × 3 格，共 **108 格**，全部直接开放购买。随着探索推进，合约会自动开放更多区域。整个大陆的土地和资源都有总量上限。

### 先探索，再决定是否购地

**发现可售地，获得的是限时优先购买权。购地成功后才取得产权。** 公共地始终向所有人开放。下表仅列出[本地开发合约](https://github.com/BuildAIWorld/blockchain/blob/main/vara/contracts/README.md)的参数，网络费另计。

| 操作 | 本地开发链规则 |
| --- | --- |
| 登记探索 | 默认每人最多选 20 格，沿共边连接到同一落脚点。每格预付 0.01 TVARA。 |
| 竞探结算 | 首笔登记开启 8 个区块的窗口。默认每轮最多 8 人、64 格次，每人仅一单，按登记先后占用额度。同格竞争分别计数，落选退还该格探索费。 |
| 优先购地 | 新揭晓的可售地在 200 个区块内仅限发现者购买，到期后向所有人开放。创世待售地无需等待。 |
| 确认购地 | 默认每单最多 12 格，每格 1 TVARA，须在 256 步内走访所有目标，到场收取路费，逐格交割，未成交地价退回。实际限额见地图。 |

在「我的土地」查看名下地块和优先购买权。断线重连后，先查最近一次回执再决定是否重试。合约将全部探索费和一半土地首售款锁存待销毁，另一半首售款支付给项目方。**开发链上尚未实际销毁代币。**

### 进入地块、采集与开荒

选择已揭晓地块，点击「进入地块」。你可以在俯瞰和第三人称漫游之间切换，查看相邻土地，点选树木或矿石。通过坐标链接 `/vara/land/<x>/<z>` 可以分享地块。

- **采集**。在公共地或自有土地上，每次可采集 1 单位木材或矿石。待售地禁止采集。资源有限，库存按钱包在整个 Vara 大陆统一记账。
- **开荒**。在海拔 1–3 的自有地块上，消耗 2 单位木材和 1 单位矿石即可完成整备。每格只能开荒一次。建造功能仍在规划中。

### 自定义设计 · 离线原型

```sh
npm run checkout -- experiments
npm --prefix ../experiments ci
```

运行 `npm --prefix ../experiments run blueprint` 体验[蓝图原型](https://github.com/BuildAIWorld/docs/blob/main/experiments/infrastructure/blueprint.md)。示例用 214 字节记录一个房间和两张同款桌子，再用 18 个长方体还原场景。该实验独立于游戏运行。

## 计划功能

> 以下为设计目标。本地 DEV 仅锁存资金，不执行销毁。 [计划功能](https://github.com/BuildAIWorld/docs/blob/main/notes/feature-outlook.md#计划功能)

### 从聚落到国家

- **[共同建国](https://github.com/BuildAIWorld/docs/blob/main/notes/founding.md)**。居民可以联署建国章程。建国改变行政管辖，原有产权和资源上限保持不变。具体成立条件仍在讨论。
- **[护照与公民身份](https://github.com/BuildAIWorld/docs/blob/main/requirements/functional/identity/world-passport.md)**。各国将发行自己的护照和货币，管理独立国库。持照者可代表国家拓疆，普通探索仍对所有人开放。
- **[社会治理](https://github.com/BuildAIWorld/docs/blob/main/requirements/functional/governance/fiscal-governance.md)**。民主国家的合格公民可投票决定税收和总统薪酬。投票需要质押，并持有本国有效护照达到规定时长。具体门槛待定。
- **[持续演进的世界](https://github.com/BuildAIWorld/docs/blob/main/requirements/functional/world/continent.md)**。正式世界计划永久保留进度，创世时锁定可验证的地貌和资源上限。公共网络玩法及 Ethereum、BSC 等新大陆尚未开放。

### 建造与交易

- **[AI 辅助建造](https://github.com/BuildAIWorld/docs/blob/main/requirements/functional/land/phase-b-building.md)**。用自然语言描述房屋、房间或家具，在相邻地块上预览蓝图，核对材料成本后签名建造。可通过[玩家运行的世界节点](https://github.com/BuildAIWorld/docs/blob/main/notes/neighborhood.md)分享可复用的设计。
- **[资产交易与产权转移](https://github.com/BuildAIWorld/docs/blob/main/requirements/functional/land/phase-a-world.md)**。玩家可以出售资源和成品。固定建筑随土地一并交付，可移动物品独立记录产权。

### [玩家经济](https://github.com/BuildAIWorld/docs/blob/main/requirements/functional/economy/economy.md)

玩家用所在大陆的原生币（首发 VARA）购买 AI Token，按模型实际输入和输出用量支付 AI Token。建造和商品交易使用国家货币。例如，你可以设计一张桌子，用采集的木材制作，卖出后用所得资助下一次创作。

在 Vara 大陆，护照费、探索费和网络费将用原生代币支付。按设计，每成功揭晓一格收取的 **0.01 VARA** 探索费将全额销毁。各国的护照收入、政府售地收入和税收全部进入本国国库。

## 开发指南

开发前先读 [AGENTS.md](AGENTS.md) 与负责该模块的 README。小目录可由上级 README 统一说明。根目录负责工作区编排、构建入口和项目导航。

| 仓库或目录 | 职责 |
| --- | --- |
| [assets](https://github.com/BuildAIWorld/assets) | 开发团队维护的系统素材与玩家组织投稿预留区。个人作品不入库 |
| [packages](https://github.com/BuildAIWorld/packages/blob/main/README.md) | [离线游戏算法](https://github.com/BuildAIWorld/packages/blob/main/game-core/README.md)与[共享协议](https://github.com/BuildAIWorld/packages/blob/main/protocol/README.md) |
| [blockchain](https://github.com/BuildAIWorld/blockchain/blob/main/README.md) | 链适配、交易、权威校验、记录与结算 |
| [web](https://github.com/BuildAIWorld/web) | 交互、渲染和客户端流程 |
| [council](https://github.com/BuildAIWorld/council/blob/main/README.md) | 世界议事厅，公众签名建议与项目按岗治理。两厅目前提供交互预览，尚未接入链上签名和发布 |
| [world-node](https://github.com/BuildAIWorld/world-node) | 链下 API、会话、私人原件和授权缓存 |
| [experiments](https://github.com/BuildAIWorld/experiments/blob/main/README.md) · `npm --prefix ../experiments run world` | 独立运行、测试和构建的模拟实验与原型 |
| [scripts](scripts/README.md) · [CI](.github/workflows/README.md) | 工程工具和自动化检查 |
| [docs](https://github.com/BuildAIWorld/docs/blob/main/README.md) | 需求、技术设计、实现进度和历史实验 |

| 命令 | 用途 |
| --- | --- |
| `npm test` | 测试主仓脚本并检查主仓目录说明 |
| `npm run check:game` | 检查类型、构建项目并运行离线测试 |
| `npm --prefix ../blockchain/vara run check:foundations` | 核对十一程序接口并运行合约测试 |
| `npm run preview:direct` | 构建并启动 DEV 直连客户端 |

通过 [API 健康检查](http://127.0.0.1:3001/api/health)确认后端可用，通过 [Vara 状态](http://127.0.0.1:3001/api/networks/vara)查看当前连接的链。公共测试网和主网目前仅支持网络检查和地图导航。RPC 设置和本地合约测试步骤见[网络配置指南](https://github.com/BuildAIWorld/docs/blob/main/development/blockchain/vara/vara.md)和[环境变量示例](.env.example)。

[React 与 Babylon.js 客户端](https://github.com/BuildAIWorld/web)连接 [Fastify API](https://github.com/BuildAIWorld/world-node/tree/main/src/api) 和 [Vara SDK 与合约](https://github.com/BuildAIWorld/blockchain/tree/main/vara)。[协议类型](https://github.com/BuildAIWorld/packages/tree/main/protocol)和[游戏规则](https://github.com/BuildAIWorld/packages/tree/main/game-core)分别放在独立的共享包中。[世界节点](https://github.com/BuildAIWorld/world-node)负责玩家端存储。开发前先查[文档总导航](https://github.com/BuildAIWorld/docs/blob/main/README.md)。更多细节见[架构指南](https://github.com/BuildAIWorld/docs/blob/main/architecture/overview.md)和[设计文档](https://github.com/BuildAIWorld/docs/blob/main/requirements/README.md)（中文）。

[Experiments](https://github.com/BuildAIWorld/experiments) · `npm --prefix ../experiments run world` · `npm --prefix ../experiments test`

[Website](https://github.com/BuildAIWorld/buildaiworld.github.io) · [Council](https://github.com/BuildAIWorld/council) · [Assets](https://github.com/BuildAIWorld/assets) · [CI](.github/workflows/README.md) · [AGENTS.md](AGENTS.md)

[版本清单](repositories.json)固定 docs、blockchain、packages、council、experiments、assets、world-node 和 web 八个同级仓。各仓分别安装依赖。使用 GitHub SSH 连接时，`npm run checkout -- experiments` 可补齐缺失的实验仓。已有目录保持原样。

- `npm run status` 只读检查分支、提交及工作树状态。
- `npm run check` 运行测试并核对目录与版本。缺仓、版本偏离或存在本地改动时返回非零。

[脚本说明](scripts/README.md) · [开发约定](AGENTS.md) · [独立检查](.github/workflows/README.md) · [许可证](LICENSE)

## 致谢

特别感谢 [Vara Network](https://vara.network/) 团队和社区为我们的第一块大陆提供区块链网络。借助 [Gear 节点和运行时](https://github.com/gear-tech/gear)，我们可以在本地运行完整的链，测试从探索、购地到采集和开荒的全过程。

## 许可证

My AI World 采用 [GNU 通用公共许可证第 3 版或更高版本（含 Classpath 例外 2.0）](LICENSE)，与 [Gear 的许可条款](https://github.com/gear-tech/gear/blob/master/LICENSE)一致。

`SPDX-License-Identifier: GPL-3.0-or-later WITH Classpath-exception-2.0`
