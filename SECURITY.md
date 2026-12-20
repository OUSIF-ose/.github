# 安全政策

## 支持范围

OUSIF 当前仓库和在线环境主要处于参考实现、模拟联调与公开草案阶段。除非发布公告另有说明，不应将其直接用于真实设备生产控制、载人、人员密集或其他高风险场景。

## 报告漏洞

请通过组织的私密安全渠道，即 GitHub 私密漏洞报告来报告：打开受影响仓库的 Security 页，点击 Report a vulnerability（例如 [ousif-connector-core 的报告入口](https://github.com/OUSIF-ose/ousif-connector-core/security/advisories/new)）。不确定属于哪个仓库时，提交到 `ousif-connector-core`。报告只有报告者和该仓库的维护者能看到。不要在公开 Issue 中披露可利用细节。报告应包含受影响仓库和版本、复现条件、影响范围、建议修复以及报告者联系方式。不得为验证漏洞而控制他人设备、访问他人数据或中断在线服务。

维护者收到报告后应确认收悉、评估影响、安排修复并在适当时间公开安全公告。目标响应时限是 72 小时内首次确认；该时限是服务目标，不构成漏洞修复完成的保证。

## 物理安全红线

- 设备本地安全面、避障、围栏、联锁和急停优先于任何平台指令。
- 模拟回执、厂商服务受理和真实动作完成必须分别记录。
- 不在日志中记录私钥、完整令牌或不必要的位置与个人信息。
- 真实设备接入前必须完成授权、版本绑定、异常恢复和现场验证。

如果漏洞可能正在影响真实设备或人员安全，请同时通知现场运营方并采取经批准的本地安全措施。

<!-- OUSIF-ENGLISH-SECTION -->
## Full English version

[Read the complete English translation](SECURITY.en.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.
