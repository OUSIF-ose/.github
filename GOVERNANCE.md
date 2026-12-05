# OUSIF 开源治理基线

## 决策主体

社区按标准工作组、协议 SIG、适配器 SIG、安全 SIG、场景 SIG、仿真 SIG、测试认证 SIG 等主题组织协作。具体成员、任期和表决权以正式公示的章程为准；未公示前，不假定任何机构或个人已经取得对应职务。

## 变更分级

- 编辑性修订：错别字、格式和不改变语义的说明，可由维护者审查合并。
- 向后兼容变更：新增可选字段、样例或测试，需附兼容说明和 CI 证据。
- 破坏性变更：消息语义、状态机、安全规则、Topic 或 Profile 的不兼容变更，须有变更请求、迁移方案和明确的新版本。
- 安全紧急修复：可先按私密流程修复，再公开必要的变更记录和审计证据。

## 公开与留痕

技术决策优先在 GitHub Issue／PR 中提出和归档，Gitee 作为国内镜像与国内协作入口。双平台发生代码分叉时不得强制覆盖，应由维护者确认权威提交、保留双方历史并记录处理结果。

每个 Release 应同时标识规范、参考实现和一致性测试的版本。公开路线图是计划而非完成承诺；实际发布以 Release 和验证报告为准。

## 商业与社区分离

赞助、会员、托管、培训和认证不得购买技术结论。商标与兼容性标识的使用规则应独立公示。开源代码的可用性不因商业合作变化而被单方面收回。

<!-- OUSIF-ENGLISH-SECTION -->
## Full English version

[Read the complete English translation](GOVERNANCE.en.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.
