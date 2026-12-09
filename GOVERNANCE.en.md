# OUSIF Open Governance Baseline

> This is the full English translation of [`GOVERNANCE.md`](GOVERNANCE.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.

## Decision bodies

The revised blueprint proposes four governance layers: a council, a technical committee, an operations committee, and a legal and compliance committee. The technical committee operates through a PMC and six SIGs covering protocols, adapters, security, scenarios, simulation and risk reduction. On the standards side, a TSG and four working groups—WG-CORE, WG-SEC, WG-APP and WG-TEST—are proposed. Specific members, terms and voting rights are governed by the formally published charter. Until that charter is published, no organization or individual is assumed to hold a corresponding role.

Ordinary technical proposals may use the blueprint's proposed 72-hour lazy consensus, while major architecture changes require a two-thirds affirmative vote. These rules apply after the charter formally takes effect. Standards CRs and engineering pull requests are linked in both directions, but a community merge does not automatically constitute standards approval, and standards project approval does not prove engineering delivery.

## Change levels

- **Editorial revisions:** corrections to typos, formatting and explanations that do not change semantics may be reviewed and merged by maintainers.
- **Backward-compatible changes:** new optional fields, examples or tests must include compatibility notes and CI evidence.
- **Breaking changes:** incompatible changes to message semantics, state machines, safety rules, topics or profiles require a change request, a migration plan and an explicit new version.
- **Urgent security fixes:** remediation may begin through a private process, followed by publication of the necessary change records and audit evidence.

## Transparency and records

Technical decisions should be proposed and archived through GitHub issues and pull requests, with Gitee serving as the China mirror and domestic collaboration entry. If the two platforms diverge, neither side may be forcibly overwritten. Maintainers must confirm the authoritative commits, preserve both histories and record the resolution.

### Dual-Owner update gate

Two Owners currently share responsibility for the organization, and each may self-review and merge their own PR under this procedure. Every human or automated update must first review new work from the other Owner, contributors and automation, including open pull requests, and build a candidate on the latest reviewed GitHub default branch. The review record binds the remote base, candidate commit, actual files, conflict dispositions and `OWNER_SELF_REVIEW` or `INDEPENDENT_REVIEW` mode; review by the other Owner is an optional safeguard. `require_last_push_approval=false` permits the last pusher to self-review, while stale-review dismissal and the force-push prohibition continue to prevent stale content from overwriting newer work. See the complete [Dual-Owner update review and overwrite-prevention procedure](UPDATE_REVIEW.en.md).

Every release should identify the versions of the specification, reference implementation and conformance tests. A public roadmap is a plan, not a commitment of completed delivery; actual releases are determined by release notes and validation reports. Changes to the architecture baseline require an ADR. Published profiles are frozen, and new capabilities are added through extension packs.

## Separation of commercial activities and the community

Sponsorship, membership, hosting, training and certification must not purchase technical conclusions. Rules for trademarks and compatibility marks must be published separately. The availability of open-source code must not be unilaterally withdrawn because of a commercial partnership change.
