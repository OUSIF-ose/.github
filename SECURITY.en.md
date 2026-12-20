# Security Policy

> This is the full English translation of [`SECURITY.md`](SECURITY.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.

## Supported scope

OUSIF repositories and online environments are currently primarily at the reference-implementation, simulated-integration and public-draft stages. Unless a release announcement explicitly states otherwise, they must not be used directly for production control of real devices, passenger carrying, crowded venues or other high-risk scenarios.

## Report a vulnerability

Report through the organization's private security channel, GitHub private vulnerability reporting: open the affected repository's Security tab and select Report a vulnerability (for example, the [ousif-connector-core reporting form](https://github.com/OUSIF-ose/ousif-connector-core/security/advisories/new)). If you are unsure which repository is affected, report it to `ousif-connector-core`. Only the reporter and that repository's maintainers can see the report. Do not disclose exploitable details in a public issue. A report should include the affected repositories and versions, reproduction conditions, scope of impact, a suggested fix and the reporter's contact details. Never control another party's devices, access another party's data or interrupt an online service to validate a vulnerability.

After receiving a report, maintainers should acknowledge receipt, assess impact, schedule remediation and publish a security advisory at an appropriate time. The target is an initial acknowledgement within 72 hours. This is a service objective, not a guarantee that remediation will be completed within that period.

## Physical safety red lines

- Device-local safety mechanisms, obstacle avoidance, fences, interlocks and emergency stop take precedence over every platform command.
- Simulated receipts, vendor-service acceptance and real action completion must be recorded separately.
- Never log private keys, complete tokens or unnecessary location or personal information.
- Real-device integration requires authorization, version binding, exception recovery and on-site validation before connection.

If a vulnerability may be affecting a real device or personal safety, also notify the on-site operator and take approved local safety measures.
