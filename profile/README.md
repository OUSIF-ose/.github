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

- 16 个公开仓库：15 个主题仓库与 1 个社区配置仓库。
- `ousif-connector-core/phase1` 提供零第三方依赖的 Python 模拟参考实现，可运行一致性自检和四个模拟场景。
- [运行控制台 v0.6.0](https://152.136.39.242/ousif/) 提供 Node.js 24＋React＋SQLite WAL 的单节点联调环境，公开区分真实设备、模拟设备、已实现能力与待验证能力。
- [企业交流演示](http://43.136.64.97/) 用于场景说明、企业调研和对接对表。
- **连接器中台初稿 v0.7.0-draft.5** 已在[腾讯云](http://43.136.64.97/ousif-lab/)与 [NAS](http://usys.fun:5000/ousif-lab/) 部署，新增 CR-014 通用设备 Profile、九类设备、自定义类型参数、线上／离线自检和六步可视化接入联调；保留 OUSIF × USYS Research 联合品牌、四色统计、D1／X2 与 S4 模拟示范。
- [draft.5 发布说明](https://github.com/OUSIF-ose/ousif-docs/blob/main/RELEASE_0.7.0-draft.5.md)与[当日进展](https://github.com/OUSIF-ose/ousif-docs/blob/main/progress/2026-12-06.md)记录 120 项跨仓库测试、本地／云端／NAS 各 67 项浏览器验收、双环境同源镜像和实机限制。
- [修订版蓝本对齐记录](https://github.com/OUSIF-ose/ousif-docs/blob/main/BLUEPRINT_ALIGNMENT_2026-12-05.md)区分架构基线、当前实现、已确认增强和待验收目标。

上述能力不等于厂商实机兼容、正式认证或生产验收。mTLS/PKI、集群高可用、万级压测、8 款内置适配器和真实设备安全验证按各自证据单独发布。

## 仓库地图

| 分类 | 仓库 |
|---|---|
| 核心 | [ousif-connector-core](https://github.com/OUSIF-ose/ousif-connector-core) |
| 适配器 | [DJI](https://github.com/OUSIF-ose/ousif-adapter-dji) · [UGV](https://github.com/OUSIF-ose/ousif-adapter-ugv) · [Robot](https://github.com/OUSIF-ose/ousif-adapter-robot) · [USV](https://github.com/OUSIF-ose/ousif-adapter-usv) · [UAV](https://github.com/OUSIF-ose/ousif-adapter-uav) |
| SDK 与工具 | [Python](https://github.com/OUSIF-ose/ousif-sdk-python) · [Go](https://github.com/OUSIF-ose/ousif-sdk-go) · [CLI](https://github.com/OUSIF-ose/ousif-cli) · [Console](https://github.com/OUSIF-ose/ousif-console) |
| 契约、部署与质量 | [Protocol](https://github.com/OUSIF-ose/ousif-protocol-spec) · [Manifests](https://github.com/OUSIF-ose/ousif-manifests) · [Conformance](https://github.com/OUSIF-ose/ousif-conformance-suite) · [Simulation](https://github.com/OUSIF-ose/ousif-sim-bridge) |
| 文档 | [ousif-docs](https://github.com/OUSIF-ose/ousif-docs) |

## 快速开始

```bash
git clone https://github.com/OUSIF-ose/ousif-connector-core.git
cd ousif-connector-core/phase1
python conformance.py
python cli.py run
```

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

**Verifiable foundation:** 16 public repositories (15 topic repositories + 1 organization configuration repository); a zero-dependency Python Phase 1 simulator; a running v0.6.0 reference console; and connector draft `0.7.0-draft.5` deployed on cloud and NAS with CR-014 common Device Profiles, nine device classes, custom type parameters, online / offline self-checks and six-step visual onboarding. The release preserves OUSIF × USYS Research branding, four metric colors and simulated D1 / X2 / S4 demonstrations. See the [draft.5 release notes](https://github.com/OUSIF-ose/ousif-docs/blob/main/RELEASE_0.7.0-draft.5.en.md), [Device Profile specification](https://github.com/OUSIF-ose/ousif-docs/blob/main/DEVICE_PROFILE_ONBOARDING.en.md) and [revised-blueprint alignment record](https://github.com/OUSIF-ose/ousif-docs/blob/main/BLUEPRINT_ALIGNMENT_2026-12-05.md).

**Quick start:** clone `ousif-connector-core`, then `cd phase1 && python conformance.py && python cli.py run`.

**Repository map:** core, five adapters (DJI/UGV/Robot/USV/UAV), SDKs and tools (Python/Go/CLI/Console), protocol/manifests/conformance/sim-bridge, and `ousif-docs`.

**Not claimed:** vendor live-device compatibility, formal certification or production acceptance. mTLS/PKI, HA clustering, 10k load tests, eight built-in adapters and real-device safety validation are reported separately with their own evidence.

**Contributing:** Issues and pull requests are welcome. See [CONTRIBUTING.md](https://github.com/OUSIF-ose/.github/blob/main/CONTRIBUTING.md) and [ousif-docs/COMMUNITY.md](https://github.com/OUSIF-ose/ousif-docs/blob/main/COMMUNITY.md). Please label evidence as *implemented*, *simulated*, *pending integration* or *planned*; never present plans or simulations as certified results.

**Licenses:** Apache-2.0 for code and CC BY 4.0 for documentation.

**Mirrors:** [GitHub OUSIF-ose](https://github.com/OUSIF-ose) (international primary) | [Gitee ousif](https://gitee.com/ousif) (China mirror).
