# My AI World · 工作区

[English](README.md) · [脚本](scripts/README.md) · [开发约定](AGENTS.md) · [独立检查](.github/workflows/README.md)

workspace 与 docs、blockchain、packages、council、experiments 同级，各自维护 Git 和依赖。[版本清单](repositories.json)固定五个同级仓的提交。除 packages 外均需要对应的私有仓访问权限。

使用 Node.js 24，在本仓执行 npm ci 和 npm test。npm run status 只读检查。显式运行 npm run checkout -- experiments 可通过 SSH 补齐缺失的实验仓，省略仓名会选择全部。已有目录不会被覆盖。新检出若定位到 main 之前的固定版本，修改前先切工作分支。npm run check 核对目录与版本，缺失、版本不一致或有改动时返回非零。

游戏 web、assets、world-node 在原父工程安装与联调。npm run dev 和 npm start 只转交该工程已有的命令。单独检出 workspace 不包含游戏。共享文档从 ../docs 读取。
