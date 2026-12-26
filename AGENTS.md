# My AI World 主仓开发约定

## 本地共享文档

从本仓根向上一级进入 `../docs/`，先读 `../docs/README.md`。本机标准布局为 `build-ai-world/my-ai-world` 与 `build-ai-world/docs` 同级。路径均相对于仓库根，不相对于当前子目录。

遇到 https://github.com/BuildAIWorld/docs 链接，只读对应的本机文档。去掉 /blob/main/、/tree/main/ 或 /raw/main/，将余下路径接到 ../docs/，目录取 README.md，锚点定位标题。不得越出文档根。例如 /blob/main/development/devops/README.md 对应 ../docs/development/devops/README.md。固定版本用 git -C ../docs show <版本>:<相对路径>。缺失时说明缺失项并询问，不自动访问 GitHub、拉取、切换分支或复制文档进本仓。

## 仓库首页

项目入口为根 README.md。仓根下的 `.github/` 及其子目录无需 README。自动化说明使用 `.github/AUTOMATION.md`，避免覆盖 GitHub 首页。

## 开发流程

1. 在联合工作区遵守上级 AGENTS.md。先读本仓 README、目标路径各级说明、工作树和暂存区差异。检查本仓与共享文档的 Git 状态，保护其他会话改动。
2. 先查 ../docs/architecture/repositories.md、../docs/development/devops/README.md 与 ../docs/planning/boards/devops/README.md。列出范围、依据与验证。先对齐文档，功能变化和新增项目目录分别确认，除非用户明确豁免。
3. 本仓负责跨仓编排。禁止收录子仓源码、链实现、私人文件、密钥和运行状态。版本清单只引用已推送且经过验证的提交。不得自动清理、切换或推送兄弟仓。
4. 同步技术 README 和共享文档的变更、看板、迭代及验证。运行 npm test 和 git diff --check。仅按用户指示提交、推送或检出缺失仓库。

## 合约更新顺序

按[发布顺序](../docs/requirements/technical/README.md#合约与客户端发布顺序)执行。先更新 docs 并经用户确认，再改 blockchain 合约，测试通过后部署到目标链并在 GitHub 发布对应版本。两项完成后才改 SDK，测试通过后按下文 GitHub Actions 流程发布。npm 回读通过后，受影响的 Web、Council 和 world-node 分别锁版、适配接口或语义变化并回归。上一步未通过不得提前进入下一步。签名、部署、推送和发布须有明确授权。

编排只消费已验证的发布版本，记录合约提交、部署与 SDK 版本的对应关系。不得用本地打包、兄弟仓 dist 或前端预览替代正式 npm 交付，不在编排脚本判断业务 ABI。

每条链只维护一个版本化 SDK 包。Web 使用 /game，Council 使用 /council，world-node 使用 /node。三个业务入口与 Vara 的 `/networks` 构建入口按同一版本发布，各消费仓独立锁定、升级与验收，历史版本按原清单重建。

按 [Vara 地址簿](../docs/development/blockchain/deployments.md) 只选择网络，不维护合约清单或摘要。本地只运行一套 DEV。主仓委托 Web 预检并报告已核验的实际目标。预检失败时停止预览，不启动另一条链或改选 RPC。

## 业务 SDK 与素材发布顺序

遵循[同仓分发规则](../docs/requirements/technical/resource-packs.md#业务-sdk-分发)。packages 只管理 protocol、game-core 等公共基础库。blockchain/<链> 与 assets 各自维护实现及对外 SDK，分别锁定内容或合约版本、SDK 版本与兼容范围。禁止向基础库或应用搬运业务实现。

素材需求或格式变更先更新 docs 并确认。制作后校验授权、规范和摘要，预览最终字节、验收并发布版本化内容，保留可回退版本。兼容的动态纯数据只切换已审核清单，禁止执行投稿代码。内置模型、纹理代码或接口变化再更新 assets SDK，禁止将私人原件和组织投稿打入 npm。

两类 SDK 均须独立构建、测试、审包并在空项目验证安装及类型。经授权由 GitHub Actions 发布到 npm，回读通过后受影响应用才能分别锁定版本、适配并回归。禁止新增兄弟源码、dist 或本地归档依赖。候选包只用于隔离验证，旧应用在迁移前保留原锁。发布、部署与推送单独授权。

Web、Council 和官网从 npm 精确锁定 @myaiworld/assets，提交对应锁文件。升级前核验正式归档摘要和独立安装，应用 CI 不检出素材仓制包。当前 world-node 与 Web 对齐 npm 版本，仅历史 game.json 检出保留旧包重建路径。

## npm 自动发布

按 [OPS-0020](../docs/development/devops/README.md#ops-0020) 执行。四个公共包由所属仓库的 GitHub Actions 工作流 `.github/workflows/publish.yml` 发布。下表中 `X.Y.Z` 为正式版本号。

| 仓库 | npm 包 | 发布标签 |
| --- | --- | --- |
| packages | `@myaiworld/protocol` | `protocol-vX.Y.Z` |
| packages | `@myaiworld/game-core` | `game-core-vX.Y.Z` |
| blockchain | `@myaiworld/vara` | `vara-sdk-vX.Y.Z` |
| assets | `@myaiworld/assets` | `assets-sdk-vX.Y.Z` |

1. 手动更新公开包版本，验证测试、导出及隔离安装。将改动经授权推送到 main，普通推送与 PR 不会发布 npm。
2. 在 main 手动运行 `publish.yml`，将完整标签名填入 `candidate` 做只读演练。确认 CI、演练和待发布提交一致。演练不会发布。
3. 逐包、逐版本取得明确发布授权后，由管理员在已验证的 main 提交上创建并推送对应受保护标签。禁止移动或删除标签。仅 GitHub 托管的发布作业通过 npm Trusted Publishing（OIDC）发布已校验的归档并生成来源证明，禁止本地直接发版或使用长期 npm 令牌。
4. 等待 `verify` 从公共注册表回读，核对精确版本、SHA-512 和独立安装结果。相同版本且摘要一致仅复验，摘要冲突立即停止。超时先核实 npm 状态，禁止盲目重发。通过后才可升级消费端，发包不自动部署应用。
