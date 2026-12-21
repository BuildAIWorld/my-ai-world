# 工作区脚本

[工作区](../README.md) · [开发约定](../AGENTS.md) · [固定版本](../repositories.json)

- [checkout.mjs](checkout.mjs) 从脚本位置向上两级定位共同父目录。默认只检查同级仓，输出路径、分支、提交与修改状态。传入 --clone 时才通过 SSH 创建缺失的检出。已有目录、符号链接、版本不同或有修改时不写入，报告异常并以非零状态退出。只处理清单中的名称，未指定时检查全部。清单更新前验证目标提交已推送到 main。
- [check-directories.mjs](check-directories.mjs) 检查本仓 Git 文件与未忽略的新文件。--siblings 可额外检查清单中已检出的同级仓。一级目录和 docs 每级须有 README.md。小目录由最近的 README 使用独立行描述，例如下方形式，路径从说明所在目录起算。
- [run.mjs](run.mjs) 仅将 npm run dev 和 npm start 转交共同父目录中已有的游戏工程。父工程自行管理依赖和环境。单独检出本仓不能运行游戏。

示例格式

```md
- `helpers/` 本模块格式化函数，不访问网络。
```

npm test 运行目录与检出测试，临时 Git 夹具不使用真实的其他仓库。npm run check 额外检查实际同级目录及版本，开发中的修改会使严格检查返回非零。
