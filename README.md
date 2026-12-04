# OUSIF.ose — 开放无人系统互连框架

> **O**pen **U**nmanned **S**ystems **I**nterconnection **F**ramework
> 面向无人机 / 无人车 / 具身机器人 / 机器狗 / 无人艇 / 城市基础设施的开放连接生态

[社区简介](https://github.com/OUSIF-ose/ousif-docs/blob/main/COMMUNITY_OVERVIEW.md) · [调用库简介](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/LIBRARY_OVERVIEW.md) · [开发者指南](https://github.com/OUSIF-ose/ousif-docs/blob/main/DEVELOPER_GUIDE.md) · [协议规范](https://github.com/OUSIF-ose/ousif-protocol-spec)

## 我们在做什么

用「统一指令集 + 连接器中台 + 开源参考实现」把 **M 种设备 × N 个平台 = M×N 次对接**降为 **M+N 次标准接入**。架构为「一体两翼三底座四体系」：连接器中台为一体，接口标准体系与开源生态为两翼，通用指令池 / 功能池 / 协同中心为三底座，标准族 / 开源实现 / 示范场景 / 认证体系为四体系。

## 当前进展

| 指标 | 状态 |
|---|---|
| 仓库 | 15 个公开仓库（核心 / 适配器 / SDK / 工具 / 标准 / 质量 / 文档） |
| 第一期参考实现 | 已发布：`ousif-connector-core/phase1` |
| 一致性自检 | **11/11 PASS，0 failure** |
| 示范场景 | 4 个场景全通，5 台设备、28 条审计事件 |
| 能力 | 25 个通用动词、5 种协议适配器、5 类装备 profile |
| 契约 | `.proto` 唯一真源，文码同发 |
| 许可 | 代码 Apache-2.0；文档与标准 CC-BY-4.0 |

## 仓库导航

| 分类 | 仓库 |
|---|---|
| 核心 | [ousif-connector-core](https://github.com/OUSIF-ose/ousif-connector-core) |
| 适配器 | [dji](https://github.com/OUSIF-ose/ousif-adapter-dji) · [ugv](https://github.com/OUSIF-ose/ousif-adapter-ugv) · [robot](https://github.com/OUSIF-ose/ousif-adapter-robot) · [usv](https://github.com/OUSIF-ose/ousif-adapter-usv) · [uav](https://github.com/OUSIF-ose/ousif-adapter-uav) |
| SDK | [python](https://github.com/OUSIF-ose/ousif-sdk-python) · [go](https://github.com/OUSIF-ose/ousif-sdk-go) |
| 工具 | [ousif-cli](https://github.com/OUSIF-ose/ousif-cli) · [ousif-console](https://github.com/OUSIF-ose/ousif-console) |
| 标准 | [ousif-protocol-spec](https://github.com/OUSIF-ose/ousif-protocol-spec) · [ousif-manifests](https://github.com/OUSIF-ose/ousif-manifests) |
| 质量 | [ousif-conformance-suite](https://github.com/OUSIF-ose/ousif-conformance-suite) · [ousif-sim-bridge](https://github.com/OUSIF-ose/ousif-sim-bridge) |
| 文档 | [ousif-docs](https://github.com/OUSIF-ose/ousif-docs) |

## 三分钟上手

```bash
git clone https://github.com/OUSIF-ose/ousif-connector-core.git
cd ousif-connector-core/phase1
python conformance.py     # 11/11 PASS
python cli.py run         # 4 个示范场景
```

零第三方依赖，Python 3.10+ 即可运行。调用库采用 `Universal Verb + Profile + Connector Hub` 模式，内置 TISA 可信安全、RDP 风险减量与世界模型桥。

## 参与社区

从 good-first-issue 或适配器模板开始 → 提 PR 通过 CI 与一致性测试 → 签署 CLA/DCO → 按 SIG 参与治理。贡献者路径：使用者 → 贡献者 → Committer → PMC。

版本火车：v1.0（2026-12，互连互操作）→ v2.0（2027，互协同）→ v3.0（2028，仿真先行与国际互操作）。

- 国际主站：<https://github.com/OUSIF-ose>
- 国内镜像：<https://gitee.com/calvinusys>（镜像工作流已就绪，Secret / 公开待配置）
