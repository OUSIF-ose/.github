import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const failures = [];
const check = (condition, message) => { if (!condition) failures.push(message); };
const pairs = [
  {
    zh: 'CONTRIBUTING.md', en: 'CONTRIBUTING.en.md',
    shared: ['ousif-protocol-spec', 'ousif-connector-core', 'ousif-conformance-suite', 'ousif-docs', 'feat:', 'fix:', 'docs:', 'test:', 'chore:', 'Signed-off-by:', 'Apache-2.0', 'CC BY 4.0'],
    zhTerms: ['选择贡献入口', '工程流程', '原创声明与许可', '安全与控制边界', 'Full English version'],
    enTerms: ['Choose a contribution entry point', 'Engineering workflow', 'Origin declaration and licensing', 'Safety and control boundaries', 'full English translation'],
  },
  {
    zh: 'SECURITY.md', en: 'SECURITY.en.md',
    shared: ['72'],
    zhTerms: ['支持范围', '报告漏洞', '物理安全红线', '72 小时', '私密安全渠道', '完整令牌', '急停', 'Full English version'],
    enTerms: ['Supported scope', 'Report a vulnerability', 'Physical safety red lines', '72 hours', 'private security channel', 'complete tokens', 'emergency stop', 'full English translation'],
  },
  {
    zh: 'GOVERNANCE.md', en: 'GOVERNANCE.en.md',
    shared: ['SIG', 'GitHub', 'Gitee', 'UPDATE_REVIEW', 'require_last_push_approval', 'good first issue', 'devices/listing'],
    zhTerms: ['现在怎么运作', '成立的条件', '这一节是规划，不是现状', '登记不是认证', '决策主体', '变更分级', '公开与留痕', '双 Owner 更新门禁', '商业与社区分离', '正式公示的章程', '强制覆盖', 'Full English version'],
    enTerms: ['How the project works today', 'Condition to start', 'This section is a plan, not the present state', 'a listing is no certification', 'Decision bodies', 'Change levels', 'Transparency and records', 'Dual-Owner update gate', 'Separation of commercial activities and the community', 'formally published charter', 'forcibly overwritten', 'topics', 'profiles', 'release', 'full English translation'],
  },
  {
    zh: 'UPDATE_REVIEW.md', en: 'UPDATE_REVIEW.en.md',
    shared: ['V1.1', '2026-12-21', 'V1.0', '2026-12-09', '17', 'pull_request', 'allowed_merge_methods=["merge"]', 'required_status_checks', 'strict_required_status_checks_policy=true', 'Run against the reference implementation', 'required_approving_review_count=0', 'require_last_push_approval=false', 'OWNER_SELF_REVIEW', 'INDEPENDENT_REVIEW', 'dismiss_stale_reviews_on_push=true', 'required_review_thread_resolution=true', 'non_fast_forward', 'bypass_actors=[]', 'previous_synced_head', 'github_base', 'candidate_head', 'candidate_files', 'integrated_commit_shas', 'requested_reviewers', 'APPROVED_FOR_PR', 'mirror-to-gitee.yml', 'scripts/publish-reviewed-pr.mjs'],
    zhTerms: ['双 Owner', '强制保护基线', '每次更新的标准流程', '审核记录的最低字段', '自动任务与镜像', '异常与变更管理', '可审计证据', 'Full English version'],
    enTerms: ['Dual-Owner', 'Mandatory protection baseline', 'Required workflow for every update', 'Minimum review-record fields', 'Automation and mirroring', 'Exceptions and changes', 'Auditable evidence', 'full English translation', 'working source of truth'],
  },
  {
    zh: 'CODE_OF_CONDUCT.md', en: 'CODE_OF_CONDUCT.en.md',
    shared: ['OUSIF'],
    zhTerms: ['期待的行为', '不接受的行为', '可复现证据', '认证证据', '隐私和安全', 'Full English version'],
    enTerms: ['Expected behavior', 'Unacceptable behavior', 'reproducible evidence', 'certification evidence', 'privacy and safety', 'full English translation'],
  },
];
for (const pair of pairs) {
  const zh = read(pair.zh);
  const en = read(pair.en);
  check(zh.includes(`](${pair.en})`), `${pair.zh}: reciprocal link to ${pair.en} missing`);
  check(en.includes(`](${pair.zh})`), `${pair.en}: reciprocal link to ${pair.zh} missing`);
  check(en.includes('working source of truth'), `${pair.en}: source-of-truth statement missing`);
  for (const token of pair.shared) {
    check(zh.includes(token), `${pair.zh}: shared token missing: ${token}`);
    check(en.includes(token), `${pair.en}: shared token missing: ${token}`);
  }
  for (const term of pair.zhTerms) check(zh.includes(term), `${pair.zh}: required term missing: ${term}`);
  for (const term of pair.enTerms) check(en.includes(term), `${pair.en}: required term missing: ${term}`);
  console.log(`CHECKED ${pair.zh} <-> ${pair.en}: ${pair.shared.length} shared tokens`);
}
if (failures.length) {
  console.error(failures.map((item) => `FAIL ${item}`).join('\n'));
  process.exit(1);
}
console.log('PASS bilingual community health files: links, contribution rules, security, governance and conduct are aligned.');
