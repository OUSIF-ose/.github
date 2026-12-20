# OUSIF 双 Owner 更新审核与防覆盖规程

> 版本：V1.1｜生效日期：2026-12-21（V1.0 生效于 2026-12-09）｜适用组织：GitHub `OUSIF-ose`｜国内镜像：Gitee `ousif`
>
> 目的：所有人工或自动更新都先审查其他 Owner、贡献者及自动任务产生的最新内容，再基于经审核的当前主线提交 PR；禁止用旧副本、强制推送或绕过审核覆盖他人工作。

## 1. 核验结论与适用范围

- 组织当前有两位直接指派的 Owner，均启用 2FA。组织成员是否公开，不影响 Owner 身份与管理责任。
- 适用于 OUSIF-ose 的 17 个公共仓库及其默认分支。GitHub 是国际主站和内容审核基准，Gitee 是非强制同步的国内镜像与协作入口。
- 组织当前套餐不执行组织级规则集，因此保护规则必须逐仓库创建并回读，不能把“组织页面存在规则”误写成已经生效。
- 本规程约束本任务的发布工具、组织公共脚本、主分支规则和自动任务；外部贡献者仍通过 Fork／PR 参与。

## 2. 强制保护基线

每个仓库的默认分支使用 `OUSIF reviewed mainline` 仓库规则集：

| 规则 | 要求 |
| --- | --- |
| `pull_request` | 所有内容更新通过 PR，不直接写入默认分支 |
| `required_approving_review_count=0` | Owner 完成内容审核后可自审合并；不设置 GitHub 不支持的形式化“作者自批准” |
| `require_last_push_approval=false` | 允许最后提交者自审；仍须保留完整审核记录和检查证据 |
| `dismiss_stale_reviews_on_push=true` | 新提交或主线变化影响差异后，已有批准失效；自审也须重新检查 |
| `required_review_thread_resolution=true` | 所有代码审查会话须解决 |
| `allowed_merge_methods=["merge"]` | 只允许合并提交（Create a merge commit），保留完整提交历史 |
| `required_status_checks` | 合并前必须通过本仓库的必需检查；`strict_required_status_checks_policy=true` 要求分支已包含最新默认分支 |
| `non_fast_forward` | 禁止强制推送和非快进覆盖 |
| `deletion` | 禁止删除默认分支 |
| `bypass_actors=[]` | 不设置常用绕过通道；紧急事项也须留下独立审计记录 |

5 个活跃仓库的必需检查如下；其余 12 个仓库已归档为只读，不配置必需检查。新增、改名或删除 CI 任务时，须同步更新规则集的必需检查，否则 PR 会一直等待不存在的检查。

| 仓库 | 必需检查 |
| --- | --- |
| `ousif-connector-core` | `Workspaces and adapters`、`Console lint and build`、`Image build and health check` |
| `ousif-conformance-suite` | `Suite self-tests and bilingual check`、`Run against the reference implementation` |
| `ousif-protocol-spec`、`ousif-docs`、`.github` | `check` |

本任务采用 `OWNER_SELF_REVIEW`：Owner 可自审并合并自己的 PR。GitHub 不允许 PR 作者点击批准自己的 PR，因此不设置一项无法由作者完成的强制批准。另一位 Owner 的复核是可选增强；如审核记录选择 `INDEPENDENT_REVIEW`，则必须等待另一位 Owner 实际批准。不得通过机器人账号制造虚假的独立审核。

## 3. 每次更新的标准流程

1. **读取线上，而非信任本地缓存。** 获取 GitHub 默认分支最新 SHA、上次同步点以来的提交、作者、文件差异、开放 Issue／PR 和自动任务记录。
2. **审查他人内容。** 阅读其他 Owner、贡献者和机器人新增或修改的完整差异，检查版本、语义、接口、安全约束、图片／附件和文档链接，不只看提交标题。
3. **检查开放 PR 冲突。** 对候选文件与每个开放 PR 的文件清单求交集；有重叠时记录“先合并、协调拆分、等待或明确无冲突”的处置，不得忽略。
4. **整合最新审核基线。** 本地落后时先以 fast-forward 或经审核的合并整合；出现分叉时保留双方历史并人工处理。禁止用 `reset --hard`、强制推送或整包覆盖抹去他人新内容。
5. **形成新的候选提交。** 新建 PR 的首个候选提交必须直接以已审核的当前远端 SHA 为父提交；已有 PR 追加提交时，最新主线与当前 PR 头都必须是新候选的祖先，只允许快进更新 PR 分支。运行相关测试并保留结果，远端、PR 头或候选文件变化后，旧审核记录作废。
6. **创建审核记录。** 记录上次同步点、当前远端基线、候选 SHA、实际文件清单、整合的上游提交、内容审核人、`OWNER_SELF_REVIEW` 或 `INDEPENDENT_REVIEW` 复核方式、可选的其他 Owner、冲突处置和说明。
7. **只创建待审 PR。** 发布器再次读取远端，校验记录后创建与本地完全一致的提交和主题分支，不更新主分支；自审模式不强制请求他人，独立复核模式则请求另一位 Owner。
8. **审核后再合并。** Owner 自审时须检查 PR 当前完整差异和检查报告；选择独立复核时须等待另一位 Owner 批准。有更新则重新审核，合并后验证 GitHub 默认分支、CI 和 Gitee 镜像提交一致。

“最新审核后内容为准”不等于“时间最新的内容自动获胜”。技术冲突须由 Owner 依据证据裁决，必要时先合并他人的 PR，再基于新主线重做本任务变更。

## 4. 审核记录的最低字段

| 字段 | 必须证明的内容 |
| --- | --- |
| `repository` | 目标仓库准确 |
| `previous_synced_head` | 上次已知同步点，可与远端比较出所有新增提交 |
| `github_base` | 本次审查时 GitHub 默认分支的完整 SHA |
| `candidate_head` | 本地候选提交的完整 SHA |
| `candidate_files` | 与实际候选差异完全一致，不多报、不漏报 |
| `integrated_commit_shas` | 已阅读并整合的上游提交完整列表 |
| `content_reviewer` | 已完成内容审查的 Owner |
| `content_review_completed=true` | 明确表示完整内容审查已完成 |
| `review_mode` | 明确选择 `OWNER_SELF_REVIEW` 或 `INDEPENDENT_REVIEW` |
| `requested_reviewers` | 自审模式可为空或请求另一 Owner；独立复核模式须至少一名其他 Owner，且不得包含当前发布账号 |
| `pr_dispositions` | 每个文件重叠开放 PR 的审核和处置 |
| `reviewed_at`／`result`／`notes` | 审核时间、`APPROVED_FOR_PR` 结果和具体说明 |

记录不包含密码、Token、私钥或个人敏感信息。发布前校验失败时不得创建分支或 PR；若远端已经变化，应保存差异证据、停止发布并重新执行流程。

## 5. 发布器与本地验证

组织仓库提供：

- `scripts/review-record.mjs`：审核记录结构、Owner、候选文件、复核模式、可选审核者与 PR 冲突处置校验。
- `scripts/publish-reviewed-pr.mjs`：最新基线、上游提交、开放 PR、精确树和候选 SHA 检查；只创建 PR，不直接更新默认分支。
- `scripts/test-review-record.mjs`：覆盖旧基线、候选变化、未审核文件、独立复核模式下的自审误用和 PR 冲突遗漏等场景。

在本仓库运行：

```bash
npm test
```

经审核的候选提交可使用以下命令创建 PR；参数均为示例，实际值必须来自当前审核记录：

```bash
GH_TOKEN=<受控令牌> OUSIF_OWNERS=<owner-a,owner-b> \
  node scripts/publish-reviewed-pr.mjs <repo> <local-path> \
  --require-exact --review-record <review.json>
```

不得为图方便省略 `--review-record` 或 `--require-exact`，也不得恢复旧的直接主分支发布脚本。

## 6. 自动任务与镜像

- 周报等自动任务只生成报告候选分支和 PR，不直接推送默认分支、不自动合并。
- 若机器人创建 PR 未可靠触发后续工作流，任务应显式对同一候选提交触发现有检查，并在 PR 中保留检查入口。
- GitHub 审核合并后，`mirror-to-gitee.yml` 才能非强制同步 Gitee `main` 和 `v*` 标签。
- Gitee 出现独立提交、非快进或其他分叉时，同步必须失败并转入人工审查；不得用 GitHub 强制覆盖。
- Gitee 暂时落后但历史是祖先关系时，可在 GitHub 审核合并后快进追赶，并回读两端 SHA。

## 7. 异常与变更管理

- **远端在审核后变化：**停止创建候选分支；重新阅读新增提交、整合、测试并生成新记录。
- **PR 审核后新增提交：**已有批准由规则集按差异失效；无论自审或独立复核，都须重新检查最新完整差异，独立复核须由另一位 Owner 重新批准。
- **发现误覆盖：**立即停止后续同步，保留两端历史和审计记录，通过新的恢复性 PR 修复，不用另一次强推掩盖。
- **Owner、令牌权限或仓库数量变化：**重新核验组织 People 页面和每个仓库规则，更新本规程、Owner 配置及测试。
- **紧急安全修复：**可按私密安全流程先控制影响，但公开内容仍须按所选模式完成 Owner 审核；不得在公开记录中泄露凭据或漏洞利用细节。

## 8. 可审计证据

每次更新至少保留：远端基线、候选 SHA、审核记录、文件差异、开放 PR 处置、测试结果、PR 链接、审核者与批准时间、合并 SHA、CI 结果和 Gitee 同步 SHA。公开报告只写实际完成的步骤；待审核、未合并、未同步和校验失败必须分别标明。

<!-- OUSIF-ENGLISH-SECTION -->
## Full English version

[Read the complete English translation](UPDATE_REVIEW.en.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.
