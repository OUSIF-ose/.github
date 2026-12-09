import assert from 'node:assert/strict';
import test from 'node:test';
import { validateReviewRecord } from './review-record.mjs';

const record = () => ({
  repository: 'ousif-docs',
  previous_synced_head: 'a'.repeat(40),
  github_base: 'b'.repeat(40),
  candidate_head: 'c'.repeat(40),
  content_reviewer: 'owner-a',
  content_review_completed: true,
  result: 'APPROVED_FOR_PR',
  reviewed_at: '2026-12-09T06:00:00Z',
  integrated_commit_shas: [],
  candidate_files: ['README.md'],
  requested_reviewers: ['owner-b'],
  pr_dispositions: {},
  notes: 'Reviewed the complete diff and confirmed no stale content overwrites the current baseline.',
});
const expected = () => ({
  repository: 'ousif-docs',
  githubBase: 'b'.repeat(40),
  candidateHead: 'c'.repeat(40),
  actor: 'owner-a',
  owners: ['owner-a', 'owner-b'],
  candidateFiles: ['README.md'],
  openPrOverlaps: [],
});

test('accepts a current, independently reviewable record', () => {
  assert.equal(validateReviewRecord(record(), expected()), true);
});

for (const [name, mutate, message] of [
  ['rejects a stale GitHub base', (r) => { r.github_base = 'd'.repeat(40); }, 'github_base'],
  ['rejects a different candidate', (r) => { r.candidate_head = 'd'.repeat(40); }, 'candidate_head'],
  ['rejects missing content review', (r) => { r.content_review_completed = false; }, 'content review'],
  ['rejects self approval', (r) => { r.requested_reviewers = ['owner-a']; }, 'cannot approve'],
  ['rejects an unreviewed file list', (r) => { r.candidate_files = ['OTHER.md']; }, 'candidate_files'],
]) {
  test(name, () => {
    const value = record();
    mutate(value);
    assert.throws(() => validateReviewRecord(value, expected()), new RegExp(message));
  });
}

test('requires a disposition for every overlapping open PR', () => {
  const input = expected();
  input.openPrOverlaps = [17];
  assert.throws(() => validateReviewRecord(record(), input), /open PR #17/);
  const value = record();
  value.pr_dispositions = { 17: { reviewed: true, resolution: 'Merge the reviewed contributor PR first, then rebase and rerun checks.' } };
  assert.equal(validateReviewRecord(value, input), true);
});
