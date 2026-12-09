const SHA = /^[0-9a-f]{40}$/;

/** Validate the human/agent review attestation before any GitHub write. */
export function validateReviewRecord(record, expected) {
  const failures = [];
  const check = (condition, message) => { if (!condition) failures.push(message); };
  check(record?.repository === expected.repository, 'repository does not match');
  check(SHA.test(record?.previous_synced_head || ''), 'previous_synced_head must be a full commit SHA');
  check(record?.github_base === expected.githubBase, 'github_base is not the current reviewed remote head');
  check(record?.candidate_head === expected.candidateHead, 'candidate_head does not match the local commit');
  check(SHA.test(record?.github_base || ''), 'github_base must be a full commit SHA');
  check(SHA.test(record?.candidate_head || ''), 'candidate_head must be a full commit SHA');
  check(record?.github_base !== record?.candidate_head, 'candidate has no new commit');
  check(expected.owners.includes(record?.content_reviewer), 'content_reviewer must be a verified organization Owner');
  check(record?.content_review_completed === true, 'content review has not been explicitly completed');
  check(record?.result === 'APPROVED_FOR_PR', 'result must be APPROVED_FOR_PR');
  check(Number.isFinite(Date.parse(record?.reviewed_at || '')), 'reviewed_at must be an ISO timestamp');
  check(typeof record?.notes === 'string' && record.notes.trim().length >= 20, 'review notes are insufficient');
  check(Array.isArray(record?.integrated_commit_shas), 'integrated_commit_shas must be listed explicitly');
  check(Array.isArray(record?.candidate_files), 'candidate_files must be listed explicitly');
  const expectedFiles = [...expected.candidateFiles].sort();
  const actualFiles = Array.isArray(record?.candidate_files) ? [...record.candidate_files].sort() : [];
  check(JSON.stringify(actualFiles) === JSON.stringify(expectedFiles), 'candidate_files do not match the actual change');
  check(['OWNER_SELF_REVIEW', 'INDEPENDENT_REVIEW'].includes(record?.review_mode), 'review_mode must be OWNER_SELF_REVIEW or INDEPENDENT_REVIEW');
  check(Array.isArray(record?.requested_reviewers), 'requested_reviewers must be listed explicitly, including when empty');
  const reviewers = Array.isArray(record?.requested_reviewers) ? record.requested_reviewers : [];
  if (record?.review_mode === 'INDEPENDENT_REVIEW') {
    check(reviewers.length > 0, 'independent review requires at least one other Owner');
  }
  for (const reviewer of reviewers) {
    check(expected.owners.includes(reviewer), `requested reviewer is not a verified Owner: ${reviewer}`);
    if (record?.review_mode === 'INDEPENDENT_REVIEW') {
      check(reviewer !== expected.actor, 'independent review cannot use the publishing account as its reviewer');
    }
  }
  for (const number of expected.openPrOverlaps || []) {
    const disposition = record?.pr_dispositions?.[String(number)];
    check(disposition?.reviewed === true && typeof disposition?.resolution === 'string' && disposition.resolution.trim().length > 0,
      `open PR #${number} overlaps and needs a documented disposition`);
  }
  if (failures.length) throw new Error(`Review record rejected:\n${failures.map((item) => `- ${item}`).join('\n')}`);
  return true;
}
