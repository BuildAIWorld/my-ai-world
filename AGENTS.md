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
