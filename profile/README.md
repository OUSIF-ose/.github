# OUSIF — 开放式无人系统接口标准体系

> **O**pen **U**nmanned **S**ystems **I**nterconnection **F**ramework  
> 无人机 / 无人车 / 无人船 / 机器人 / 自动机场 / 城市基础设施的统一接入底座

[![License: Apache-2.0](https://img.shields.io/badge/Code-Apache--2.0-blue.svg)](https://github.com/OUSIF-ose/.github/blob/main/LICENSE) [![License: CC BY 4.0](https://img.shields.io/badge/Docs-CC--BY--4.0-lightgrey.svg)](https://github.com/OUSIF-ose/ousif-docs/blob/main/LICENSE) ![Repos](https://img.shields.io/badge/Repos-15%20%2B%20config-orange)

**国际主站** https://github.com/OUSIF-ose ｜ **国内镜像** https://gitee.com/ousif ｜ **运行控制台** https://152.136.39.242/ousif/ ｜ **交流演示** http://43.136.64.97/

## 我们在做什么

用适配器把厂商私有协议统一翻译为 OUSIF 开放标准：**设备一次接入、全域互联，平台一次开发、多品牌即插即用**。对接成本从 M 种设备 × N 个平台 = M×N 套，降为 M+N 套标准接入。

架构为「一体两翼三底座四体系」：连接器中台为一体，接口标准体系与开源生态为两翼，通用指令池 / 功能池 / 协同中心为三底座，标准族 / 开源实现 / 示范场景 / 认证体系为四体系。

## 运行态参考实现（v0.6.0）

站点 https://152.136.39.242/ousif/ 提供可操作的联调环境：

- 运行环境：Node.js 24 + React + SQLite WAL，单节点联调。
- 接入通道：HTTPS JSON、WebSocket JSON、MQTT 5.0 桥、Modbus TCP 只读桥。
- 消息契约：`message_id` 唯一、`boot_id` + 递增 `sequence`、UTC ISO 8601；指令 `ACCEPTED` → `SUCCEEDED`/`FAILED`，不确定记 `UNKNOWN` 并保留资源占用。
- 控制约束：控制租约代次、独占预留、任务时间窗、幂等事务、告警与审计。
- 适配器目录（[#adapters](https://152.136.39.242/ousif/#adapters)）5 项：3 条可用通道（`ousif-http`、`ousif-ws`、`mqtt5`），2 个待共建方向（DJI Cloud、Unitree）。
- 边界：软件联调不等于厂商实机兼容或生产验收；mTLS/PKI、集群高可用、万级压测属于后续建设。

## 仓库地图（15 个主题仓库）

| 分类 | 仓库 |
|---|---|
| 核心 | [ousif-connector-core](https://github.com/OUSIF-ose/ousif-connector-core) |
| 适配器 | [dji](https://github.com/OUSIF-ose/ousif-adapter-dji) · [ugv](https://github.com/OUSIF-ose/ousif-adapter-ugv) · [robot](https://github.com/OUSIF-ose/ousif-adapter-robot) · [usv](https://github.com/OUSIF-ose/ousif-adapter-usv) · [uav](https://github.com/OUSIF-ose/ousif-adapter-uav) |
| SDK | [python](https://github.com/OUSIF-ose/ousif-sdk-python) · [go](https://github.com/OUSIF-ose/ousif-sdk-go) |
| 工具 | [ousif-cli](https://github.com/OUSIF-ose/ousif-cli) · [ousif-console](https://github.com/OUSIF-ose/ousif-console) |
| 标准 | [ousif-protocol-spec](https://github.com/OUSIF-ose/ousif-protocol-spec) · [ousif-manifests](https://github.com/OUSIF-ose/ousif-manifests) |
| 质量 | [ousif-conformance-suite](https://github.com/OUSIF-ose/ousif-conformance-suite) · [ousif-sim-bridge](https://github.com/OUSIF-ose/ousif-sim-bridge) |
| 文档 | [ousif-docs](https://github.com/OUSIF-ose/ousif-docs) |

Gitee 镜像同名同路径：https://gitee.com/ousif 。两侧通过 `.github/workflows/mirror-to-gitee.yml` 对齐。

## 协议与标准口径（V1.0 草案）

- **物模型三要素**：属性 / 事件 / 服务，能力可自动发现。
- **能力分级 L1–L5**：V1.0 实现到 L4，L5 保留等级号；小设备 L1–L2 即可接入。
- **六级 Topic 七通道**：遥测 / 指令 / 事件 / 请求 / 状态 / 实时遥控各走各道。
- **18 位设备编码**：2 位类型 + 4 位厂商 + 12 位序列，厂商 SN 作别名映射。
- 已发布 T/SZUIA 090-2025《全空间无人体系 术语和定义》、T/SSCIA 001-2023《开放式无人系统接口协议指令集（第一阶段）》（覆盖低速无人车）；统一协议 V1.0 在编并内置新老标准桥接。

## 快速开始

```bash
git clone https://github.com/OUSIF-ose/ousif-connector-core.git
cd ousif-connector-core/phase1
python conformance.py     # 一致性自检
python cli.py run         # 示范场景
```

零第三方依赖，Python 3.10+ 即可运行。接入工具包：https://github.com/OUSIF-ose/ousif-cli/releases/download/adapter-kit-v0.6.0/ousif-adapter-kit.zip

## 参与共建

从 good-first-issue 或适配器模板开始 → 提 PR 通过 CI 与一致性测试 → 签署 CLA/DCO → 按 SIG 参与治理。贡献者路径：使用者 → 贡献者 → Committer → PMC。

- 社区简介：https://github.com/OUSIF-ose/ousif-docs/blob/main/COMMUNITY_OVERVIEW.md
- 站点与仓库对齐清单：https://github.com/OUSIF-ose/ousif-docs/blob/main/SITE_ALIGNMENT.md
- 共建任务：https://152.136.39.242/ousif/#adapters

## 许可

代码 Apache-2.0；规范文档与标准 CC-BY-4.0（`ousif-protocol-spec` 为双许可口径）。
