# OUSIF — 开放式无人系统接口标准体系

> Open Unmanned Systems Interconnection Framework
> 面向无人机、无人车、无人船、具身机器人与城市基础设施的开放接口、连接器中台和开源社区。

[![Code](https://img.shields.io/badge/Code-Apache--2.0-blue.svg)](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/LICENSE) [![Docs](https://img.shields.io/badge/Docs-CC--BY--4.0-lightgrey.svg)](https://github.com/OUSIF-ose/ousif-docs/blob/main/LICENSE)

**国际主站**：[GitHub OUSIF-ose](https://github.com/OUSIF-ose) ｜ **国内镜像**：[Gitee OUSIF](https://gitee.com/ousif)

## 目标与边界

OUSIF 通过版本化消息契约、功能簇和厂商适配器，把 M 类设备接入 N 个平台的重复定制，转化为可复用的 M＋N 标准接入。体系坚持三条边界：不替代设备操作系统，不替代业务平台，不替代法定监管程序。

总体架构为“一体两翼三底座四体系”：一体是接口标准体系；两翼是标准族与开源实现；三底座是通用指令池、功能池和协同中心；四体系是指令池、协同中心、风险减量和开源社区生态。

## 当前可验证基础

- 16 个公开仓库：15 个主题仓库与 1 个社区配置仓库。
- `ousif-connector-core/phase1` 提供零第三方依赖的 Python 模拟参考实现，可运行一致性自检和四个模拟场景。
- [运行控制台 v0.6.0](https://152.136.39.242/ousif/) 提供 Node.js 24＋React＋SQLite WAL 的单节点联调环境，公开区分真实设备、模拟设备、已实现能力与待验证能力。
- [企业交流演示](http://43.136.64.97/) 用于场景说明、企业调研和对接对表。
- **连接器中台初稿 v0.7.0-draft.2** 已在[腾讯云](http://43.136.64.97/ousif-lab/)与 [NAS](http://usys.fun:5000/ousif-lab/) 部署，提供 D1 Ultra 机器狗远遥、灵犀 X2 远程导览和 S4“马戏表演”双机模拟协同示范。
- [发布说明](https://github.com/OUSIF-ose/ousif-docs/blob/main/RELEASE_0.7.0-draft.2.md)与[场景进展报告](https://github.com/OUSIF-ose/ousif-docs/blob/main/progress/2026-12-05-circus.md)记录 64 项跨仓库测试、三地各 47 项浏览器验收、双环境同源镜像和实机限制。

上述能力不等于厂商实机兼容、正式认证或生产验收。mTLS/PKI、集群高可用、万级压测和真实设备安全验证按各自证据单独发布。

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

从文档纠错、样例报文、测试用例或模拟适配器开始。协议变更须同步契约、参考实现与一致性测试；真实设备控制须具备明确授权和现场验证。

- [贡献指南](https://github.com/OUSIF-ose/.github/blob/main/CONTRIBUTING.md)
- [治理基线](https://github.com/OUSIF-ose/.github/blob/main/GOVERNANCE.md)
- [安全政策](https://github.com/OUSIF-ose/.github/blob/main/SECURITY.md)
- [站点与仓库对齐清单](https://github.com/OUSIF-ose/ousif-docs/blob/main/SITE_ALIGNMENT.md)
