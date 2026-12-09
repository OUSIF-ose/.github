import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { validateReviewRecord } from './review-record.mjs';

const args = process.argv.slice(2);
const repo = args[0];
const localArg = args[1];
const requireExact = args.includes('--require-exact');
const recordIndex = args.indexOf('--review-record');
const recordPath = recordIndex >= 0 ? args[recordIndex + 1] : null;
const owners = (process.env.OUSIF_OWNERS || '').split(',').map((item) => item.trim()).filter(Boolean);
if (!repo || !localArg || !process.env.GH_TOKEN || !requireExact || !recordPath || owners.length < 2) {
  throw new Error('Usage: GH_TOKEN=... OUSIF_OWNERS=owner-a,owner-b node scripts/publish-reviewed-pr.mjs <repo> <local-path> --require-exact --review-record <review.json>');
}
const local = path.resolve(localArg);
const evidenceDir = path.resolve('analysis/upstream-review');
const headers = {
  Authorization: `Bearer ${process.env.GH_TOKEN}`,
  Accept: 'application/vnd.github+json',
  'X-GitHub-Api-Version': '2022-11-28',
  'User-Agent': 'OUSIF-reviewed-release-engineering',
};
const api = async (method, endpoint, body, allow404 = false) => {
  const response = await fetch(`https://api.github.com${endpoint}`, {
    method, headers: { ...headers, ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}) },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const text = await response.text();
  let data;
  try { data = JSON.parse(text); } catch { data = { message: text }; }
  if (allow404 && response.status === 404) return null;
  if (!response.ok) throw new Error(`${method} ${endpoint}: ${response.status} ${data.message || text}`);
  return data;
};
const git = (gitArgs, encoding = 'utf8') => execFileSync('git', ['-C', local, '-c', 'core.quotepath=false', ...gitArgs], { encoding, maxBuffer: 50 * 1024 * 1024 });
const gitBuffer = (gitArgs) => execFileSync('git', ['-C', local, '-c', 'core.quotepath=false', ...gitArgs], { maxBuffer: 50 * 1024 * 1024 });
const saveReviewRequired = (details) => {
  fs.mkdirSync(evidenceDir, { recursive: true });
  const target = path.join(evidenceDir, `${repo.replace(/[^A-Za-z0-9_.-]/g, '_')}-${Date.now()}.json`);
  fs.writeFileSync(target, JSON.stringify(details, null, 2));
  return target;
};
const dirty = git(['status', '--porcelain']).trim();
if (dirty) throw new Error(`Working copy must be clean before publication:\n${dirty}`);
const head = git(['rev-parse', 'HEAD']).trim();
const parents = git(['rev-list', '--parents', '-n', '1', 'HEAD']).trim().split(/\s+/).slice(1);
const repository = await api('GET', `/repos/OUSIF-ose/${repo}`);
const defaultBranch = repository.default_branch;
const remoteRef = await api('GET', `/repos/OUSIF-ose/${repo}/git/ref/heads/${defaultBranch}`);
const remoteParent = remoteRef.object.sha;
if (head === remoteParent) {
  console.log(JSON.stringify({ repo, local: head, github: remoteParent, exact: true, files: 0, unchanged: true }, null, 2));
  process.exit(0);
}
if (parents.length !== 1 || parents[0] !== remoteParent) {
  const localBase = parents[0] || null;
  let comparison = null;
  if (localBase) comparison = await api('GET', `/repos/OUSIF-ose/${repo}/compare/${localBase}...${remoteParent}`);
  const report = saveReviewRequired({
    repository: repo,
    local_head: head,
    local_base: localBase,
    github_head: remoteParent,
    status: comparison?.status || 'NO_COMMON_BASE',
    upstream_commits: (comparison?.commits || []).map((commit) => ({ sha: commit.sha, message: commit.commit.message, author: commit.author?.login || commit.commit.author.name })),
    upstream_files: (comparison?.files || []).map((file) => ({ filename: file.filename, status: file.status, additions: file.additions, deletions: file.deletions })),
    required_action: 'Review every newer upstream commit and open PR, integrate the approved current content into a fresh candidate, rerun checks and create a new review record. Do not force-push.',
  });
  throw new Error(`Remote baseline is newer or diverged. No GitHub content was written. Review evidence: ${report}`);
}
const changed = git(['diff', '--name-status', parents[0], head]).trim().split(/\r?\n/).filter(Boolean);
if (!changed.length) throw new Error('No changed files in HEAD');
const candidateFiles = changed.map((line) => line.split(/\t/).at(-1));
const record = JSON.parse(fs.readFileSync(path.resolve(recordPath), 'utf8'));
const actor = (await api('GET', '/user')).login;
const openPrs = await api('GET', `/repos/OUSIF-ose/${repo}/pulls?state=open&base=${defaultBranch}&per_page=100`);
const openPrOverlaps = [];
for (const pr of openPrs) {
  const files = await api('GET', `/repos/OUSIF-ose/${repo}/pulls/${pr.number}/files?per_page=100`);
  const overlap = files.map((file) => file.filename).filter((name) => candidateFiles.includes(name));
  if (overlap.length) openPrOverlaps.push(pr.number);
}
validateReviewRecord(record, {
  repository: repo,
  githubBase: remoteParent,
  candidateHead: head,
  actor,
  owners,
  candidateFiles,
  openPrOverlaps,
});
let integrated = [];
if (record.previous_synced_head !== remoteParent) {
  const comparison = await api('GET', `/repos/OUSIF-ose/${repo}/compare/${record.previous_synced_head}...${remoteParent}`);
  if (!['ahead', 'identical'].includes(comparison.status)) {
    const report = saveReviewRequired({ repository: repo, previous_synced_head: record.previous_synced_head, github_head: remoteParent, comparison });
    throw new Error(`Previously synchronized history is not an ancestor of the reviewed current head. No content written: ${report}`);
  }
  integrated = comparison.commits.map((commit) => commit.sha);
  const actualIntegrated = [...(record.integrated_commit_shas || [])].sort();
  if (JSON.stringify(actualIntegrated) !== JSON.stringify([...integrated].sort())) {
    throw new Error(`integrated_commit_shas does not match the reviewed upstream commits: ${integrated.join(', ')}`);
  }
  if (integrated.length) {
    const latest = comparison.commits.at(-1);
    if (Date.parse(record.reviewed_at) < Date.parse(latest.commit.committer.date)) {
      throw new Error('Review record predates the latest integrated upstream commit');
    }
  }
}
const remoteCommit = await api('GET', `/repos/OUSIF-ose/${repo}/git/commits/${remoteParent}`);
const tree = [];
for (const line of changed) {
  const [status, ...paths] = line.split(/\t/);
  const file = paths.at(-1);
  if (status.startsWith('D')) {
    tree.push({ path: file, mode: '100644', type: 'blob', sha: null });
    continue;
  }
  const content = gitBuffer(['show', `${head}:${file}`]);
  const blob = await api('POST', `/repos/OUSIF-ose/${repo}/git/blobs`, { content: content.toString('base64'), encoding: 'base64' });
  tree.push({ path: file, mode: '100644', type: 'blob', sha: blob.sha });
}
const remoteTree = await api('POST', `/repos/OUSIF-ose/${repo}/git/trees`, { base_tree: remoteCommit.tree.sha, tree });
const localTree = git(['rev-parse', 'HEAD^{tree}']).trim();
if (remoteTree.sha !== localTree) throw new Error(`Tree mismatch: local=${localTree} GitHub=${remoteTree.sha}`);
const meta = git(['show', '-s', '--format=%an%x00%ae%x00%aI%x00%cn%x00%ce%x00%cI', 'HEAD']).trim().split('\0');
const rawCommit = git(['cat-file', 'commit', 'HEAD']);
const message = rawCommit.slice(rawCommit.indexOf('\n\n') + 2);
const created = await api('POST', `/repos/OUSIF-ose/${repo}/git/commits`, {
  message,
  tree: remoteTree.sha,
  parents: [remoteParent],
  author: { name: meta[0], email: meta[1], date: meta[2] },
  committer: { name: meta[3], email: meta[4], date: meta[5] },
});
if (created.sha !== head) throw new Error(`Commit mismatch: local=${head} GitHub=${created.sha}; ref not updated`);
const latestBeforeBranch = await api('GET', `/repos/OUSIF-ose/${repo}/git/ref/heads/${defaultBranch}`);
if (latestBeforeBranch.object.sha !== remoteParent) {
  throw new Error(`GitHub moved from ${remoteParent} to ${latestBeforeBranch.object.sha}; candidate branch was not created. Review and rebuild from the newer content.`);
}
const branchRepository = repo.replace(/^\.+/, '').replace(/[^A-Za-z0-9_-]/g, '-');
const branch = `agent/${branchRepository}-${head.slice(0, 12)}`;
let branchRef = await api('GET', `/repos/OUSIF-ose/${repo}/git/ref/heads/${branch}`, undefined, true);
if (branchRef && branchRef.object.sha !== head) throw new Error(`Review branch already exists at another commit: ${branch}`);
if (!branchRef) branchRef = await api('POST', `/repos/OUSIF-ose/${repo}/git/refs`, { ref: `refs/heads/${branch}`, sha: head });
const query = new URLSearchParams({ state: 'open', head: `OUSIF-ose:${branch}`, base: defaultBranch });
const existingPrs = await api('GET', `/repos/OUSIF-ose/${repo}/pulls?${query}`);
let pr = existingPrs[0];
if (!pr) {
  const body = [
    '## Reviewed update',
    '',
    `- Reviewed GitHub base: \`${remoteParent}\``,
    `- Candidate: \`${head}\``,
    `- Content reviewer: \`${record.content_reviewer}\``,
    `- Integrated upstream commits: ${integrated.length ? integrated.map((sha) => `\`${sha}\``).join(', ') : 'none beyond the reviewed base'}`,
    `- Open PR overlaps reviewed: ${openPrOverlaps.length ? openPrOverlaps.map((number) => `#${number}`).join(', ') : 'none'}`,
    '',
    record.notes,
    '',
    'Review mode: ' + record.review_mode + '. An Owner may self-review after completing the content and conflict review; an independent Owner review is optional unless the record selects INDEPENDENT_REVIEW. If the base or candidate changes, repeat the review and rerun checks. Never force-push over newer work.',
  ].join('\n');
  pr = await api('POST', `/repos/OUSIF-ose/${repo}/pulls`, { title: message.split(/\r?\n/)[0], body, head: branch, base: defaultBranch });
}
if (record.requested_reviewers.length) {
  await api('POST', `/repos/OUSIF-ose/${repo}/pulls/${pr.number}/requested_reviewers`, { reviewers: record.requested_reviewers });
}
console.log(JSON.stringify({
  repo,
  mode: 'pull_request',
  local: head,
  github_base: remoteParent,
  candidate: created.sha,
  exact: created.sha === head,
  files: changed.length,
  branch,
  pull_request: pr.number,
  url: pr.html_url,
  requested_reviewers: record.requested_reviewers,
  main_updated: false,
}, null, 2));
