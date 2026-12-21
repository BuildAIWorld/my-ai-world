# 工作区工程脚本

[上级目录](../README.md) · [开发约定](../AGENTS.md)

[run.mjs](run.mjs) 协调跨包开发、启动及冒烟检查。开发模式启动 @myaiworld/world-node 和 @myaiworld/web，构建模式由 world-node/dist/index.js 提供 web/dist。单链部署放在对应链的 scripts，业务逻辑放在所属模块。

## 目录职责检查

运行 `node scripts/check-directories.mjs`。检查器依据 Git 跟踪及未忽略的新文件确定目录，跳过已删除文件和未跟踪的忽略项。根目录、每个一级目录和 docs 下所有目录都须有自己的 README.md。

小型代码、测试或资源目录与上级模块职责一致时，可直接在最近的模块 README 写一行职责说明。下例覆盖一个模块内部的 helpers 和 helpers/test 两级小目录。

- `helpers/` 只负责本模块的纯格式化函数，不接入网络。
- `helpers/test/` 覆盖格式化边界及错误输入。

每个省略 README 的目录都要单独列出，路径从该模块起算，以斜杠结尾。检查器识别行首的 Markdown 列表项、反引号路径及其后的非空说明。不会跨过更近的 README 或按通配符继承。独立构建、独立权限或职责复杂的模块仍应单独写指南。职责是否准确由评审与开发者核对。

修改脚本后运行 `node --test scripts/check-directories.test.mjs`，测试使用临时 Git 仓库，不改项目索引。

## 独立检出与联合检查

根目录 [repositories.json](../repositories.json) 固定 docs、blockchain、packages 三个独立仓的组合。首次检出父工程后用有权访问 BuildAIWorld 两个私有仓的 SSH 身份执行 `node scripts/checkout.mjs`，再执行 `npm ci`。已有副本只报告提交与改动，绝不自动更新或清理。新检出落后于远端时按清单分离检出，开发前先切工作分支。版本升级时先在子仓提交并推送，通过联合检查后更新清单。

目录检查器分别列出父仓及同级三个检出的跟踪文件与未忽略新文件。根 npm run check 额外运行链上 ABI 文档核对。根链命令转交环境变量，个人配置留在父工程 .env。各子仓在自己的目录提交、推送和拉取，父仓不跟踪其文件或内部 Git 元数据。
