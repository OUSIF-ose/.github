# OUSIF Dual-Owner Update Review and Overwrite Prevention

> Version: V1.1 · Effective: 2026-12-21 (V1.0 took effect on 2026-12-09) · Organization: GitHub `OUSIF-ose` · China mirror: Gitee `ousif`
>
> This is the full English translation of [`UPDATE_REVIEW.md`](UPDATE_REVIEW.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.
>
> Purpose: every human or automated update first reviews the latest work from the other Owner, contributors and automation, then submits a PR against the approved current mainline. No stale copy, force-push or review bypass may overwrite another person's work.

## 1. Verified scope

- The organization currently has two directly assigned Owners, both with 2FA enabled. Member visibility does not change Owner identities or responsibilities.
- This procedure applies to all 17 public OUSIF-ose repositories and their default branches. GitHub is the international primary and reviewed-content baseline; Gitee is the non-forcefully synchronized China mirror and collaboration entry.
- The current organization plan does not enforce organization-level rulesets. Protection must therefore be created and read back for each repository; the presence of an organization rule alone must not be reported as active enforcement.
- The procedure governs the task publisher, organization scripts, default-branch rules and automation. External contributors continue to use forks and pull requests.

## 2. Mandatory protection baseline

Each repository uses the `OUSIF reviewed mainline` repository ruleset on its default branch:

| Rule | Requirement |
| --- | --- |
| `pull_request` | Every content update uses a PR; no direct default-branch write |
| `required_approving_review_count=0` | An Owner may self-review and merge after the content review; GitHub does not support a formal self-approval by the PR author |
| `require_last_push_approval=false` | The last pusher may self-review; complete review records and check evidence remain mandatory |
| `dismiss_stale_reviews_on_push=true` | Changes affecting the reviewed diff invalidate existing approvals; self-review must also be repeated |
| `required_review_thread_resolution=true` | All review conversations must be resolved |
| `allowed_merge_methods=["merge"]` | Only merge commits (Create a merge commit) are allowed, keeping the complete commit history |
| `required_status_checks` | The repository's required checks must pass before merging; `strict_required_status_checks_policy=true` requires the branch to contain the latest default branch |
| `non_fast_forward` | Force-pushes and non-fast-forward overwrites are prohibited |
| `deletion` | The default branch cannot be deleted |
| `bypass_actors=[]` | No routine bypass; emergencies still require a separate audit trail |

The 5 active repositories require the checks below; the other 12 repositories are archived and read-only, so they have no required checks. When a CI job is added, renamed or removed, update the ruleset's required checks at the same time; otherwise pull requests keep waiting for a check that never runs.

| Repository | Required checks |
| --- | --- |
| `ousif-connector-core` | `Workspaces and adapters`, `Console lint and build`, `Image build and health check` |
| `ousif-conformance-suite` | `Suite self-tests and bilingual check`, `Run against the reference implementation` |
| `ousif-protocol-spec`, `ousif-docs`, `.github` | `check` |

The task uses `OWNER_SELF_REVIEW`: an Owner may self-review and merge their own PR. Because GitHub does not let a PR author approve their own PR, no impossible mandatory author approval is configured. Review by the other Owner is an optional safeguard. If the record selects `INDEPENDENT_REVIEW`, actual approval from the other Owner is required. A bot account must never be used to simulate independent review.

## 3. Required workflow for every update

1. **Read the remote, not a local cache.** Obtain the current GitHub default-branch SHA, all commits since the previous synchronization point, their authors and file diffs, open issues/PRs and automation records.
2. **Review other people's content.** Read the complete changes made by the other Owner, contributors and bots. Check versions, semantics, interfaces, safety constraints, images/attachments and document links rather than relying on commit titles.
3. **Check open-PR conflicts.** Intersect the candidate file list with every open PR. Record whether each overlap must merge first, be split, wait or is explicitly non-conflicting.
4. **Integrate the latest reviewed baseline.** If the local copy is behind, fast-forward it or create a reviewed merge. On divergence, preserve both histories and resolve the conflict deliberately. Never erase newer work with `reset --hard`, a force-push or wholesale file replacement.
5. **Create a new candidate.** The first candidate for a new PR directly parents the reviewed current remote SHA. For an update to an existing PR, both the latest mainline and the current PR head must be ancestors of the new candidate, and only a fast-forward PR-branch update is allowed. Run the applicable tests and retain the results. Any remote, PR-head or candidate-file change invalidates the earlier review record.
6. **Create a review record.** Bind the previous synchronization point, current remote base, candidate SHA, actual files, integrated upstream commits, content reviewer, `OWNER_SELF_REVIEW` or `INDEPENDENT_REVIEW` mode, optional other Owner reviewers, conflict dispositions and explanatory notes.
7. **Create only a reviewable PR.** The publisher rereads the remote and validates the record before creating an exact commit and topic branch. It does not update the default branch. Self-review does not require another reviewer; independent mode requests the other Owner.
8. **Review before merging.** An Owner self-review examines the complete current PR diff and checks. Independent mode waits for the other Owner's approval. Updates require another review. After merging, verify the GitHub default branch, CI and Gitee mirror SHA.

“Latest reviewed content wins” does not mean that the newest timestamp automatically wins. Owners resolve technical conflicts using evidence. Where necessary, merge the other contributor's PR first and rebuild this task's change on the new mainline.

## 4. Minimum review-record fields

| Field | Evidence required |
| --- | --- |
| `repository` | Exact target repository |
| `previous_synced_head` | Previous known synchronization point used to enumerate every new upstream commit |
| `github_base` | Full reviewed GitHub default-branch SHA |
| `candidate_head` | Full local candidate SHA |
| `candidate_files` | Exact actual candidate file list with no omissions |
| `integrated_commit_shas` | Complete list of reviewed and integrated upstream commits |
| `content_reviewer` | Owner who completed the content review |
| `content_review_completed=true` | Explicit completion of the complete content review |
| `review_mode` | Explicitly selects `OWNER_SELF_REVIEW` or `INDEPENDENT_REVIEW` |
| `requested_reviewers` | Empty or another Owner in self-review mode; independent mode requires at least one other Owner and excludes the publishing account |
| `pr_dispositions` | Review and resolution for every overlapping open PR |
| `reviewed_at` / `result` / `notes` | Review time, `APPROVED_FOR_PR` and specific notes |

Records contain no passwords, tokens, private keys or personal sensitive information. A validation failure prevents branch or PR creation. If the remote changes, retain the diff evidence, stop and repeat the workflow.

## 5. Publisher and local validation

The organization repository provides:

- `scripts/review-record.mjs`: validates record structure, Owners, candidate files, review mode, optional reviewers and open-PR dispositions.
- `scripts/publish-reviewed-pr.mjs`: checks the current base, upstream commits, open PRs, exact tree and candidate SHA; creates only a PR and never directly updates the default branch.
- `scripts/test-review-record.mjs`: tests stale bases, changed candidates, unreviewed files, self-review misuse in independent mode and missing PR dispositions.

Run locally:

```bash
npm test
```

Create a PR from a reviewed candidate with the following command. All arguments are examples; actual values must come from the current review record:

```bash
GH_TOKEN=<controlled-token> OUSIF_OWNERS=<owner-a,owner-b> \
  node scripts/publish-reviewed-pr.mjs <repo> <local-path> \
  --require-exact --review-record <review.json>
```

Never omit `--review-record` or `--require-exact` for convenience, and never restore the legacy direct-to-main publisher.

## 6. Automation and mirroring

- Weekly reports and similar automation create only candidate branches and PRs. They do not push directly to the default branch or merge automatically.
- If a bot-created PR does not reliably trigger another workflow, the automation explicitly dispatches the existing check against the same candidate commit and leaves its entry in the PR.
- Only after a reviewed GitHub merge may `mirror-to-gitee.yml` synchronize Gitee `main` and `v*` tags without force.
- An independent Gitee commit, non-fast-forward update or divergence must stop synchronization for human review. GitHub must not forcibly overwrite Gitee.
- A temporarily behind Gitee branch may be fast-forwarded after the reviewed GitHub merge when its history is an ancestor; read back both SHAs.

## 7. Exceptions and changes

- **Remote changed after review:** stop before creating the candidate branch; review, integrate, test and record the change again.
- **New commit after PR approval:** the ruleset invalidates affected approvals; both self-review and independent review must examine the latest complete diff again. Independent mode requires fresh approval from the other Owner.
- **Suspected overwrite:** stop downstream synchronization, preserve both histories and audit records, and repair through a new recovery PR rather than another force-push.
- **Owner, token-permission or repository-count change:** verify the organization People page and every repository rule again, then update this procedure, Owner configuration and tests.
- **Urgent security remediation:** contain the impact through the private security process where necessary, but public content still requires Owner review under the selected mode and must not expose credentials or exploitable details.

## 8. Auditable evidence

Retain at least the remote base, candidate SHA, review record, file diff, open-PR dispositions, test results, PR link, reviewers and approval times, merge SHA, CI results and Gitee synchronization SHA. Public reports distinguish pending review, unmerged, unsynchronized and failed validation from completed work.
