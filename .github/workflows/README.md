# 持续集成

定义触发条件、权限和验证步骤。复用 npm 脚本，禁止让外部投稿以高权限执行。

[上级目录](../README.md) · [开发约定](../../AGENTS.md)

所有推送与 PR 均执行不依赖私有仓的目录和脚本检查。联合检查只在受信任的 main 推送时使用 BUILDAIWORLD_READ_TOKEN。令牌限 docs 和 blockchain 的 Contents 只读权限，按 repositories.json 固定提交检出，检出后不保存令牌。各子仓在自己的 CI 中独立检查推送与 PR，无需跨仓令牌。

公开的 BuildAIWorld/packages 同样按清单固定版本，检出时无需以上私有仓令牌。
