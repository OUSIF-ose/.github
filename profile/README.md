# OUSIF — 开放式无人系统接口标准体系

![OUSIF 标志](https://raw.githubusercontent.com/OUSIF-ose/ousif-docs/main/assets/brand/ousif-logo.png)

> Open Unmanned Systems Interconnection Framework（面向系统与场景互联）
> Open Unmanned Systems Interface Framework（面向产品接口标准化）
> 面向无人机、无人车、无人船、具身机器人与城市基础设施的开放接口、连接器中台和开源社区。

[![Code](https://img.shields.io/badge/Code-Apache--2.0-blue.svg)](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/LICENSE) [![Docs](https://img.shields.io/badge/Docs-CC--BY--4.0-lightgrey.svg)](https://github.com/OUSIF-ose/ousif-docs/blob/main/LICENSE)

**发起方与统筹方：深圳市中安无人系统研究院（USYS Research）。**

Copyright © 2026 深圳市中安无人系统研究院（USYS Research）。保留所有权利。OUSIF 与 USYS Research 的名称、标志及视觉识别资料的相关知识产权归该院或相应权利人所有；代码与文档仍按各仓库许可证授权。详见[品牌、标志与产权说明](https://github.com/OUSIF-ose/ousif-docs/blob/main/BRAND.md)。

**国际主站**：[GitHub OUSIF-ose](https://github.com/OUSIF-ose) ｜ **国内镜像**：[Gitee OUSIF](https://gitee.com/ousif)

## 目标与边界

OUSIF 通过版本化消息契约、功能簇和厂商适配器，把 M 类设备接入 N 个平台的重复定制，转化为可复用的 M＋N 标准接入。体系坚持三条边界：不替代设备操作系统，不替代业务平台，不替代法定监管程序。

依据修订版架构蓝本，总体架构为“一体两翼三底座四体系”：**一体是 OUSIF 协议体系**；两翼是标准族与开源实现；三底座是通用指令池、功能池和协同中心；四体系是通用指令池体系、协作中心体系、风险减量体系和开源社区生态体系。功能簇由命令、属性、事件构成，能力 Level 1–3、数据保护 L0–L3 与一致性认证 L1–L4 分别声明。

## 当前可验证基础

- 17 个公开仓库中 5 个活跃：实现仓库 `ousif-connector-core`（连接器核心、风险减量库、3 个演示适配器、控制台和部署配置），以及 `ousif-protocol-spec`、`ousif-conformance-suite`、`ousif-docs` 和社区配置仓库 `.github`。其余 12 个已归档：6 个已连同提交历史并入 `ousif-connector-core`，6 个规划中、暂无代码。
- **当前版本 0.10.0（2026-12-24 发布）**：规范、参考实现和一致性测试以同一版本号发布——[规范 v0.10.0](https://github.com/OUSIF-ose/ousif-protocol-spec/releases/tag/v0.10.0)、[参考实现 v0.10.0](https://github.com/OUSIF-ose/ousif-connector-core/releases/tag/v0.10.0)、[一致性测试 v0.10.0](https://github.com/OUSIF-ose/ousif-conformance-suite/releases/tag/v0.10.0)。本版本增加真机只读接入，适用于任何厂商：实验室部署可以登记只读测试的真机并接收其状态，对真机的指令请求一律拒绝；尚未在真机上运行。参考实现是 Node.js 单节点实现，默认只连接模拟设备；发布前由一致性测试对其镜像做黑盒测试，32 条用例中 30 条通过、0 条失败、2 条不适用，规范缺口为 0，报告附在 Release 中。版本记录见[版本与路线图](https://github.com/OUSIF-ose/ousif-docs/blob/main/site/pages/roadmap.md)。其余功能与 0.9.0-draft.0 相同：在 0.8.0-draft.0 的 CR-015 模拟授权、离线协同和独立风险减量库基础上，新增保险中台工作区与全生命周期数据库；保留 CR-014、联合品牌、D1／X2 和 S4 全部演示。功能说明见 [0.9.0-draft.0 发布说明](https://github.com/OUSIF-ose/ousif-docs/blob/main/RELEASE_0.9.0-draft.0.md)。
- [CR-015 中英文规范候选](https://github.com/OUSIF-ose/ousif-docs/blob/main/AUTHORIZATION_RISK_REDUCTION.md)明确离线时限、撤销缓存、防重放、角色权限、设备与操作员证据；风险评分和保险预核对不构成自动承保或理赔决定。
- [0.8.0-draft.0 发布说明](https://github.com/OUSIF-ose/ousif-docs/blob/main/RELEASE_0.8.0-draft.0.md)与[当日进展](https://github.com/OUSIF-ose/ousif-docs/blob/main/progress/2026-12-06.md)记录 139 项跨仓库测试和每环境 85 项浏览器验收；实际镜像与远端结果以该发布记录为准。
- [修订版蓝本对齐记录](https://github.com/OUSIF-ose/ousif-docs/blob/main/BLUEPRINT_ALIGNMENT_2026-12-05.md)区分架构基线、当前实现、已确认增强和待验收目标。
- `ousif-connector-core/legacy/phase1` 是早期的 Python 历史模拟器，只作追溯，不代表当前实现。
- [运行控制台 v0.6.0](https://152.136.39.242/ousif/) 是独立的旧系统，源码不在上述仓库中；[企业交流演示](http://43.136.64.97/) 用于场景说明、企业调研和对接对表。

上述能力不等于厂商实机兼容、正式认证或生产验收。mTLS/PKI、集群高可用、万级压测、8 款内置适配器和真实设备安全验证按各自证据单独发布。

## 接入设备

任何厂商的设备都用同一套步骤、同一种设备 Profile 和同一套状态名称接入，不用修改连接器的代码。

| 你要做的事 | 从这里开始 |
|---|---|
| 看哪些型号已经登记、各自验证到哪一步 | [设备目录](https://github.com/OUSIF-ose/ousif-docs/blob/main/devices/catalog.md) |
| 在实验室接一台真机 | [设备接入手册](https://github.com/OUSIF-ose/ousif-docs/blob/main/devices/README.md) |
| 设备说 MAVLink、VDA 5050 或 ROS 2 标准消息 | [按协议接入](https://github.com/OUSIF-ose/ousif-docs/blob/main/devices/protocols.md)：不用写读取代码 |
| 给新厂商、新型号做适配 | [接入新厂商、新型号](https://github.com/OUSIF-ose/ousif-docs/blob/main/devices/new-device.md)、[厂商信息表](https://github.com/OUSIF-ose/ousif-docs/blob/main/devices/vendor-form.md)、[通用状态字段](https://github.com/OUSIF-ose/ousif-docs/blob/main/devices/state-fields.md) |
| 把自己的型号登记进目录 | [设备目录的登记规则](https://github.com/OUSIF-ose/ousif-docs/blob/main/devices/listing.md) |

目前是只读接入：连接器接收设备状态，不向真机发送任何指令。这部分已随 v0.10.0 发布。v0.10.0 之后、还没有随正式版本发布的有：边缘代理的安装包 `ousif-edge`，MAVLink、VDA 5050 和 ROS 2 的通用只读读取程序，以及一条命令完成阶段 0、1 自检并生成测试报告的 `ousif-edge verify`。

目录里现在有智元 D1 Ultra 和灵犀 X2 两个型号，证据等级都是 `SIMULATED`：读取程序用模拟的 SDK 测试通过，**还没有任何型号在真机上运行过**。登记进目录不是认证，也不代表厂商与 OUSIF 有合作关系。

## 仓库地图

| 分类 | 仓库 |
|---|---|
| 实现 | [ousif-connector-core](https://github.com/OUSIF-ose/ousif-connector-core)：连接器核心、真机只读接入的公共部分、风险减量库、DJI／配送流程／智元演示适配器、控制台和部署配置 |
| 契约与质量 | [Protocol](https://github.com/OUSIF-ose/ousif-protocol-spec) · [Conformance](https://github.com/OUSIF-ose/ousif-conformance-suite) |
| 文档与社区 | [ousif-docs](https://github.com/OUSIF-ose/ousif-docs) · [.github](https://github.com/OUSIF-ose/.github) |
| 已归档：并入实现仓库 | [ousif-risk-reduction](https://github.com/OUSIF-ose/ousif-risk-reduction) · [ousif-console](https://github.com/OUSIF-ose/ousif-console) · [ousif-manifests](https://github.com/OUSIF-ose/ousif-manifests) · [ousif-adapter-dji](https://github.com/OUSIF-ose/ousif-adapter-dji) · [ousif-adapter-ugv](https://github.com/OUSIF-ose/ousif-adapter-ugv) · [ousif-adapter-robot](https://github.com/OUSIF-ose/ousif-adapter-robot) |
| 已归档：规划中、暂无代码 | [UAV](https://github.com/OUSIF-ose/ousif-adapter-uav) · [USV](https://github.com/OUSIF-ose/ousif-adapter-usv) · [Python SDK](https://github.com/OUSIF-ose/ousif-sdk-python) · [Go SDK](https://github.com/OUSIF-ose/ousif-sdk-go) · [CLI](https://github.com/OUSIF-ose/ousif-cli) · [Simulation](https://github.com/OUSIF-ose/ousif-sim-bridge) |

已归档的仓库只读，提交历史和链接都保留。

## 快速开始

当前实现在 [ousif-connector-core](https://github.com/OUSIF-ose/ousif-connector-core)，克隆这一个仓库即可运行和测试，步骤见其 README 的“快速开始”一节。

## 参与共建

从文档纠错、样例报文、测试用例或模拟适配器开始。协议变更须同步 CR、契约、参考实现与一致性测试；真实设备控制须具备明确授权和现场验证。

- [贡献指南](https://github.com/OUSIF-ose/.github/blob/main/CONTRIBUTING.md)
- [治理基线](https://github.com/OUSIF-ose/.github/blob/main/GOVERNANCE.md)
- [安全政策](https://github.com/OUSIF-ose/.github/blob/main/SECURITY.md)
- [站点与仓库对齐清单](https://github.com/OUSIF-ose/ousif-docs/blob/main/SITE_ALIGNMENT.md)

<!-- OUSIF-ENGLISH-SECTION -->
## English

> English companion for international contributors. The Chinese text above is the working source of truth; this section is maintained in sync with it.

**Names and scope:** OUSIF uses **Open Unmanned Systems Interconnection Framework** for system and scenario interconnection and **Open Unmanned Systems Interface Framework** for product-interface standardization. The community covers open interfaces, connector middleware and open-source collaboration for UAVs, UGVs, USVs, embodied robots and urban infrastructure.

**Initiator and copyright:** OUSIF is initiated and coordinated by Shenzhen CPS Unmanned System Research Institute (USYS Research). Copyright © 2026 USYS Research. All rights reserved. Rights in the OUSIF and USYS Research names, logos and visual-identity materials remain with the Institute or the respective rights holders. Code and documentation remain governed by each repository's license. See the [brand and ownership guide](https://github.com/OUSIF-ose/ousif-docs/blob/main/BRAND.en.md).

**Architecture and boundaries:** the OUSIF protocol system is the unified rule core; standards families and open-source implementations are its two carriers; the instruction pool, function pool and coordination center form three runtime foundations; and four operational systems cover the instruction pool, collaboration center, risk reduction and the open-source community ecosystem. Capability clusters comprise commands, attributes and events. Capability Level 1–3, data-protection L0–L3 and conformance-certification L1–L4 are declared separately. Versioned contracts and vendor adapters turn repeated customization for M device types across N platforms into reusable M+N integrations. OUSIF does not replace device operating systems, business platforms or statutory regulatory procedures.

**Verifiable foundation:** of the 17 public repositories, 5 are active: the implementation repository `ousif-connector-core` (connector core, risk-reduction library, three demo adapters, console and deployment files), plus `ousif-protocol-spec`, `ousif-conformance-suite`, `ousif-docs` and the organization configuration repository `.github`. The other 12 are archived: six were merged into `ousif-connector-core` with their commit history, and six are planned repositories with no code yet. The current version is `0.10.0` (released 2026-12-24): the specification, reference implementation and conformance suite are released together under one version number — [specification v0.10.0](https://github.com/OUSIF-ose/ousif-protocol-spec/releases/tag/v0.10.0), [reference implementation v0.10.0](https://github.com/OUSIF-ose/ousif-connector-core/releases/tag/v0.10.0) and [conformance suite v0.10.0](https://github.com/OUSIF-ose/ousif-conformance-suite/releases/tag/v0.10.0). This version adds read-only access for physical devices of any vendor: a lab deployment can register a physical device for read-only tests and receive its state, and every command to a physical device is refused; it has not run on a physical robot yet. The reference implementation is a single-node Node.js implementation that connects only to simulated devices by default; before release, the conformance suite tested its image as a black box: of 32 cases, 30 pass, 0 fail and 2 are not applicable, with no specification gaps, and the report is attached to the release. The [versions and roadmap](https://github.com/OUSIF-ose/ousif-docs/blob/main/site/pages/roadmap.md) page (in Chinese) lists every release. Its other features are those of `0.9.0-draft.0`: on top of the `0.8.0-draft.0` CR-015 simulated authorization, offline coordination and independent risk-reduction library, it adds insurance-platform workspaces and a lifecycle database. CR-014 onboarding, OUSIF × USYS Research branding, four metric colors and simulated D1 / X2 / S4 demonstrations are preserved. See the [0.9.0-draft.0 release notes](https://github.com/OUSIF-ose/ousif-docs/blob/main/RELEASE_0.9.0-draft.0.en.md), [CR-015 candidate](https://github.com/OUSIF-ose/ousif-docs/blob/main/AUTHORIZATION_RISK_REDUCTION.en.md) and [revised-blueprint alignment record](https://github.com/OUSIF-ose/ousif-docs/blob/main/BLUEPRINT_ALIGNMENT_2026-12-05.md). The [0.8.0-draft.0 evidence baseline](https://github.com/OUSIF-ose/ousif-docs/blob/main/RELEASE_0.8.0-draft.0.en.md) contains 139 cross-repository tests and 85 browser checks per environment; actual remote results and image identity are recorded in the release notes. The Python Phase 1 simulator under `ousif-connector-core/legacy/phase1` is kept for history only and is not the current implementation. The v0.6.0 reference console is a separate legacy system whose source code is not in these repositories.

**Connect a device:** devices of any vendor are connected with the same steps, the same Device Profile and the same state names, without changing the connector. The [device catalog](https://github.com/OUSIF-ose/ousif-docs/blob/main/devices/catalog.en.md) lists the models and how far each has been verified. Start with the [device manuals](https://github.com/OUSIF-ose/ousif-docs/blob/main/devices/README.en.md) to connect a physical device in a lab; with [Connect by protocol](https://github.com/OUSIF-ose/ousif-docs/blob/main/devices/protocols.en.md) for a device that speaks MAVLink, VDA 5050 or standard ROS 2 messages, which needs no reader code; or with [Connect a new vendor or model](https://github.com/OUSIF-ose/ousif-docs/blob/main/devices/new-device.en.md), the [vendor form](https://github.com/OUSIF-ose/ousif-docs/blob/main/devices/vendor-form.en.md) and the [common state fields](https://github.com/OUSIF-ose/ousif-docs/blob/main/devices/state-fields.en.md) to adapt any other one. The [rules of the device catalog](https://github.com/OUSIF-ose/ousif-docs/blob/main/devices/listing.en.md) say how a model is listed. Access is read-only today: the connector receives the state and sends no command to a physical device. It was released with v0.10.0. Added since v0.10.0 and not part of a formal release yet: the installable edge agent package `ousif-edge`, generic read-only readers for MAVLink, VDA 5050 and ROS 2, and `ousif-edge verify`, one command for the self-check of stages 0 and 1 with a test report. The catalog lists the AgiBot D1 Ultra and Lingxi X2 at the level `SIMULATED`: their readers pass the tests with a simulated SDK, and **no model has run on a physical robot yet**. A listing is no certification and does not mean that the vendor cooperates with OUSIF.

**Quick start:** clone [`ousif-connector-core`](https://github.com/OUSIF-ose/ousif-connector-core) alone and follow the "Quick start" section of its README to run and test everything.

**Repository map:** the implementation in `ousif-connector-core`; protocol and conformance; `ousif-docs` and `.github`. Archived and read-only: the six repositories merged into `ousif-connector-core` (risk reduction, console, manifests and the DJI, UGV and Robot adapters) and the six planned repositories with no code yet (UAV, USV, Python SDK, Go SDK, CLI and sim-bridge).

**Not claimed:** vendor live-device compatibility, formal certification or production acceptance. mTLS/PKI, HA clustering, 10k load tests, eight built-in adapters and real-device safety validation are reported separately with their own evidence.

**Contributing:** Issues and pull requests are welcome. See [CONTRIBUTING.md](https://github.com/OUSIF-ose/.github/blob/main/CONTRIBUTING.md) and [ousif-docs/COMMUNITY.md](https://github.com/OUSIF-ose/ousif-docs/blob/main/COMMUNITY.md). Please label evidence as *implemented*, *simulated*, *pending integration* or *planned*; never present plans or simulations as certified results.

**Licenses:** Apache-2.0 for code and CC BY 4.0 for documentation.

**Mirrors:** [GitHub OUSIF-ose](https://github.com/OUSIF-ose) (international primary) | [Gitee ousif](https://gitee.com/ousif) (China mirror).
