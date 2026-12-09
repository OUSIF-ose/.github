# OUSIF 开源治理基线

## 决策主体

修订版蓝本规划理事会、技术委员会、运营委员会、法务合规委员会四层治理。技术委员会按 PMC＋六大 SIG 组织协作，六个 SIG 分别为协议、适配器、安全、场景、仿真、风险减量；标准侧另规划 TSG 与 WG-CORE、WG-SEC、WG-APP、WG-TEST 四个工作组。具体成员、任期和表决权以正式公示的章程为准；未公示前，不假定任何机构或个人已经取得对应职务。

一般技术提案可采用蓝本提出的 72 小时懒共识，重大架构变更采用三分之二以上赞成表决；上述规则须经章程正式生效后执行。标准 CR 与工程 PR 双向关联，但社区合并不自动等于标准批准，标准立项也不自动代表工程已经交付。

## 变更分级

- 编辑性修订：错别字、格式和不改变语义的说明，可由维护者审查合并。
- 向后兼容变更：新增可选字段、样例或测试，需附兼容说明和 CI 证据。
- 破坏性变更：消息语义、状态机、安全规则、Topic 或 Profile 的不兼容变更，须有变更请求、迁移方案和明确的新版本。
- 安全紧急修复：可先按私密流程修复，再公开必要的变更记录和审计证据。

## 公开与留痕

技术决策优先在 GitHub Issue／PR 中提出和归档，Gitee 作为国内镜像与国内协作入口。双平台发生代码分叉时不得强制覆盖，应由维护者确认权威提交、保留双方历史并记录处理结果。

### 双 Owner 更新门禁

组织当前由两位 Owner 共同承担管理责任，均可按规程自审并合并自己的 PR。任何人工或自动更新都必须先审查其他 Owner、贡献者和自动任务的新增内容及开放 PR，基于经审核的最新 GitHub 默认分支形成候选提交。审核记录须绑定远端基线、候选提交、实际文件、冲突处置和 `OWNER_SELF_REVIEW` 或 `INDEPENDENT_REVIEW` 模式；另一 Owner 复核为可选增强。`require_last_push_approval=false` 允许最后提交者自审，过期批准失效与禁止强推继续防止旧内容覆盖新工作。完整流程见[双 Owner 更新审核与防覆盖规程](UPDATE_REVIEW.md)。

每个 Release 应同时标识规范、参考实现和一致性测试的版本。公开路线图是计划而非完成承诺；实际发布以 Release 和验证报告为准。架构基线的变更须有 ADR，已发布 Profile 冻结，新能力通过扩展包叠加。

## 商业与社区分离

赞助、会员、托管、培训和认证不得购买技术结论。商标与兼容性标识的使用规则应独立公示。开源代码的可用性不因商业合作变化而被单方面收回。

<!-- OUSIF-ENGLISH-SECTION -->
## Full English version

[Read the complete English translation](GOVERNANCE.en.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.
