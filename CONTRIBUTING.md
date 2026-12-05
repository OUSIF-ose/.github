# 参与 OUSIF 共建

OUSIF 欢迎设备厂商、平台方、场景方、科研机构和独立开发者参与。贡献可以从文档纠错、样例报文、测试用例或适配器开始，不要求先具备设备。

## 选择贡献入口

- 协议语义：在 `ousif-protocol-spec` 提交问题或变更请求，说明场景、字段语义、兼容影响和测试证据。
- 中台实现：在 `ousif-connector-core` 提交可复现的缺陷或功能建议。
- 厂商接入：在对应 `ousif-adapter-*` 仓库提供公开资料、样例和测试；保密资料不得上传到公开 Issue。
- 一致性测试：任何协议或适配器变更都应在 `ousif-conformance-suite` 增加正向和负向用例。
- 文档与活动：在 `ousif-docs` 提交修订，公开内容须区分已实现、模拟演示、规划和待厂商验证。

## 工程流程

1. Fork 仓库并创建主题分支。
2. 提交小而完整的变更，附测试方法、结果和破坏性变更说明。
3. 提交信息采用 `feat:`、`fix:`、`docs:`、`test:`、`chore:` 等前缀。
4. 通过代码审查和 CI 后由维护者合并。协议变更须关联对应 Schema、参考实现和测试用例。
5. 不在 Issue、PR、日志或样例中提交密码、访问令牌、私钥、个人敏感信息或未授权厂商资料。

## 原创声明与许可

轻量贡献可使用 Developer Certificate of Origin（DCO），在提交信息中加入 `Signed-off-by: 姓名 <邮箱>`。核心代码或企业贡献如要求 CLA，以对应仓库当时公示的流程为准。代码默认采用 Apache-2.0；文档默认采用 CC BY 4.0；具体以仓库许可证为准。

## 安全与控制边界

AI 可以辅助生成映射、代码和测试，但不得绕过人工审查直接控制设备。本地急停、避障、联锁和最小风险处置不得依赖云端持续在线。新增真实设备控制能力必须附接口版本、授权范围、异常路径和实机验证记录。

<!-- OUSIF-ENGLISH-SECTION -->
## English

> English companion for international contributors. The Chinese text above is the working source of truth; this section is maintained in sync with it.

**Scope:** How to contribute to OUSIF: device vendors, platform providers, scenario owners, researchers and individual developers are welcome. No hardware is required to start with docs, sample messages or tests.

**Entry points:** protocol semantics in `ousif-protocol-spec`; reproducible connector bugs/features in `ousif-connector-core`; public vendor materials and samples in the matching `ousif-adapter-*`; positive and negative cases in `ousif-conformance-suite`; documentation revisions in `ousif-docs`.
**Engineering flow:** fork and branch; submit small complete changes with test methods, results and breaking-change notes; use `feat:`/`fix:`/`docs:`/`test:`/`chore:` commit prefixes; pass review and CI. Protocol changes must update schema, reference implementation and tests.
**Origin and licensing:** DCO (`Signed-off-by: Name <email>`) for lightweight contributions; CLA when a repository explicitly requires it. Code is Apache-2.0 and documentation is CC BY 4.0 unless a repository states otherwise.
**Safety:** AI may assist with mappings, code and tests but must not bypass human review to control devices. Local emergency stop, obstacle avoidance, interlocks and minimal-risk handling must not depend on cloud connectivity.

**Contributing:** Issues and pull requests are welcome. See [CONTRIBUTING.md](https://github.com/OUSIF-ose/.github/blob/main/CONTRIBUTING.md) and [ousif-docs/COMMUNITY.md](https://github.com/OUSIF-ose/ousif-docs/blob/main/COMMUNITY.md). Please label evidence as *implemented*, *simulated*, *pending integration* or *planned*; never present plans or simulations as certified results.

**License:** Apache-2.0.

**Mirrors:** [GitHub OUSIF-ose](https://github.com/OUSIF-ose) (international primary) | [Gitee ousif](https://gitee.com/ousif) (China mirror).
