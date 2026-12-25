# Contribute to OUSIF

> This is the full English translation of [`CONTRIBUTING.md`](CONTRIBUTING.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.

OUSIF welcomes device vendors, platform providers, scenario owners, research institutions and independent developers. You can begin with a documentation correction, a sample message, a test case or an adapter; access to hardware is not required.

## Choose a contribution entry point

- **Protocol semantics:** open an issue or change request in `ousif-protocol-spec`, describing the scenario, field semantics, compatibility impact and test evidence.
- **Connector implementation:** submit a reproducible defect or feature proposal in `ousif-connector-core`.
- **Vendor integration:** adapt the device as [Connect a new vendor or model](https://github.com/OUSIF-ose/ousif-docs/blob/main/devices/new-device.en.md) says; for a device that speaks MAVLink, VDA 5050 or standard ROS 2 messages see [Connect by protocol](https://github.com/OUSIF-ose/ousif-docs/blob/main/devices/protocols.en.md). The adapter files may live under `adapters/` in `ousif-connector-core` or stay in a repository of the vendor; afterwards list the model as the [rules of the device catalog](https://github.com/OUSIF-ose/ousif-docs/blob/main/devices/listing.en.md) say. Never upload confidential material to a public issue.
- **A first contribution:** start with a task labelled `good first issue`; each one says what to change and when it is done.
- **Conformance testing:** every protocol or adapter change should add positive and negative cases to `ousif-conformance-suite`.
- **Documentation and events:** submit revisions in `ousif-docs`. Public content must distinguish implemented functionality, simulated demonstrations, plans and vendor validation still to be completed.

## Engineering workflow

1. Fork the repository and create a topic branch.
2. Submit a small but complete change with its test method, results and any breaking-change explanation.
3. Use commit prefixes such as `feat:`, `fix:`, `docs:`, `test:` and `chore:`.
4. Maintainers merge after code review and CI pass. Protocol changes must link the corresponding schema, reference implementation and test cases.
5. Never submit passwords, access tokens, private keys, sensitive personal information or unauthorized vendor material in an issue, pull request, log or example.

## Origin declaration and licensing

Lightweight contributions may use the Developer Certificate of Origin (DCO) by adding `Signed-off-by: Name <email>` to the commit message. If core code or an enterprise contribution requires a CLA, follow the process published by the relevant repository at that time. Code defaults to Apache-2.0 and documentation to CC BY 4.0; the repository's own license takes precedence.

## Safety and control boundaries

AI may assist with mappings, code and tests, but must not bypass human review to control devices. Local emergency stop, obstacle avoidance, interlocks and minimum-risk handling must not depend on continuous cloud connectivity. Every new real-device control capability must include the interface version, authorization scope, exception paths and on-device validation records.
