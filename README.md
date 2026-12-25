# OUSIF 社区配置

[![Checks](https://github.com/OUSIF-ose/.github/actions/workflows/check-bilingual.yml/badge.svg?branch=main)](https://github.com/OUSIF-ose/.github/actions/workflows/check-bilingual.yml)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue)](LICENSE)

本仓库保存 OUSIF 组织的公开主页与社区健康文件。GitHub 国际主站为 `OUSIF-ose`，Gitee 国内镜像为 `ousif`。

## 文件

- `profile/README.md`：组织公开主页。
- `CONTRIBUTING.md`：贡献流程、许可和物理安全边界。
- `CODE_OF_CONDUCT.md`：社区行为准则。
- `GOVERNANCE.md`：变更、发布、镜像和商业隔离基线。
- [UPDATE_REVIEW.md](UPDATE_REVIEW.md)／[UPDATE_REVIEW.en.md](UPDATE_REVIEW.en.md)：双 Owner 更新前审核、开放 PR 冲突检查、最新基线门禁和防旧版覆盖规程。
- `SECURITY.md`：漏洞私密报告和真实设备安全要求。
- `SUPPORT.md`：问题、适配器共建与安全支持入口。
- `CONTRIBUTING.en.md`、`SECURITY.en.md`、`GOVERNANCE.en.md`、`CODE_OF_CONDUCT.en.md`：上述四份文件的完整英文版，与中文源文成对维护。

## 双平台同步

各主题仓库的 `mirror-to-gitee.yml` 只同步 GitHub `main` 分支和 `v*` 标签，不执行强制推送。Gitee 出现独立提交或历史分叉时，同步应失败并进入人工处理，不得用 GitHub 直接覆盖。

公开文档中的“已实现”“模拟”“规划中”“待联调”“已认证”必须分别使用，不得互相替代。

<!-- OUSIF-ENGLISH-SECTION -->
## English

> English companion for international contributors. The Chinese text above is the working source of truth; this section is maintained in sync with it.

**Scope:** Organization configuration repository: public profile and community health files for the OUSIF organization.

**Files:** `profile/README.md` (organization home page), `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `GOVERNANCE.md`, `SECURITY.md` and `SUPPORT.md`; full English translations are provided in `CONTRIBUTING.en.md`, `CODE_OF_CONDUCT.en.md`, `GOVERNANCE.en.md` and `SECURITY.en.md`. [UPDATE_REVIEW.md](UPDATE_REVIEW.md) and [UPDATE_REVIEW.en.md](UPDATE_REVIEW.en.md) define the dual-Owner pre-update review, open-PR conflict checks, current-base gate and stale-overwrite prevention procedure.
**Mirror policy:** topic repositories sync GitHub `main` and `v*` tags to Gitee through `mirror-to-gitee.yml` without force push. If Gitee diverges, synchronization should fail and be handled manually rather than overwritten from GitHub.
**Publication discipline:** implemented, simulated, planned, pending integration and certified are distinct states and must never be used interchangeably.

**Contributing:** Issues and pull requests are welcome. See [CONTRIBUTING.md](https://github.com/OUSIF-ose/.github/blob/main/CONTRIBUTING.md) and [ousif-docs/COMMUNITY.md](https://github.com/OUSIF-ose/ousif-docs/blob/main/COMMUNITY.md). Please label evidence as *implemented*, *simulated*, *pending integration* or *planned*; never present plans or simulations as certified results.

**License:** Apache-2.0.

**Mirrors:** [GitHub OUSIF-ose](https://github.com/OUSIF-ose) (international primary) | [Gitee ousif](https://gitee.com/ousif) (China mirror).
