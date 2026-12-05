# 安全政策

## 支持范围

OUSIF 当前仓库和在线环境主要处于参考实现、模拟联调与公开草案阶段。除非发布公告另有说明，不应将其直接用于真实设备生产控制、载人、人员密集或其他高风险场景。

## 报告漏洞

请通过组织公示的私密安全渠道报告，不要在公开 Issue 中披露可利用细节。报告应包含受影响仓库和版本、复现条件、影响范围、建议修复以及报告者联系方式。不得为验证漏洞而控制他人设备、访问他人数据或中断在线服务。

维护者收到报告后应确认收悉、评估影响、安排修复并在适当时间公开安全公告。目标响应时限是 72 小时内首次确认；该时限是服务目标，不构成漏洞修复完成的保证。

## 物理安全红线

- 设备本地安全面、避障、围栏、联锁和急停优先于任何平台指令。
- 模拟回执、厂商服务受理和真实动作完成必须分别记录。
- 不在日志中记录私钥、完整令牌或不必要的位置与个人信息。
- 真实设备接入前必须完成授权、版本绑定、异常恢复和现场验证。

如果漏洞可能正在影响真实设备或人员安全，请同时通知现场运营方并采取经批准的本地安全措施。

<!-- OUSIF-ENGLISH-SECTION -->
## English

> English companion for international contributors. The Chinese text above is the working source of truth; this section is maintained in sync with it.

**Scope:** OUSIF security policy.

**Scope:** current repositories and online environments are reference implementations, simulation integration and public drafts. Unless a release announcement says otherwise, do not use them for production control of real devices, passenger carrying, crowded venues or other high-risk scenarios.
**Reporting:** use the organization's private security channel; do not disclose exploitable details in public Issues. Include affected repositories/versions, reproduction steps, impact, suggested fix and contact details. Never control others' devices, access others' data or interrupt online services to validate a vulnerability.
**Response target:** first acknowledgement within 72 hours (a service goal, not a fix guarantee).
**Physical safety red lines:** device-local safety, obstacle avoidance, fences, interlocks and emergency stop override any platform command; simulated receipts, vendor acceptance and physical completion are recorded separately; never log private keys, full tokens or unnecessary personal/location data; real-device onboarding requires authorization, version binding, exception recovery and site validation.

**Contributing:** Issues and pull requests are welcome. See [CONTRIBUTING.md](https://github.com/OUSIF-ose/.github/blob/main/CONTRIBUTING.md) and [ousif-docs/COMMUNITY.md](https://github.com/OUSIF-ose/ousif-docs/blob/main/COMMUNITY.md). Please label evidence as *implemented*, *simulated*, *pending integration* or *planned*; never present plans or simulations as certified results.

**License:** Apache-2.0.

**Mirrors:** [GitHub OUSIF-ose](https://github.com/OUSIF-ose) (international primary) | [Gitee ousif](https://gitee.com/ousif) (China mirror).
