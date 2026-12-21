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
