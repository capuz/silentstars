/**
 * issue-body.ts — fields of a submission issue (.github/ISSUE_TEMPLATE/submit-project.yml).
 * Used by process-submission.ts and, later, by bsky-queue-drain.ts to find the
 * submitter's email without storing it in the public repo.
 */

export function parseIssueBody(body: string): { repo: string; email: string; subscribe: boolean } {
  const extract = (label: string): string => {
    // GitHub YAML template renders as:  ### Label\n\nvalue\n\n### Next...
    const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const m = body.match(new RegExp(`###\\s+${escaped}\\s*\\n+([\\s\\S]*?)(?=\\n###|$)`));
    const value = m ? m[1].trim() : '';
    // Empty optional field: \n+ eats the blank lines, so the lazy group starts
    // right on the next "###" heading and the (?=\n###) lookahead can no longer
    // stop it — it swallows that whole section (issue #8: TO_EMAIL became the
    // "### Newsletter" block). A capture starting with ### means "field empty".
    return value.startsWith('###') ? '' : value;
  };
  return {
    repo:      extract('GitHub repo (owner/repo)'),
    email:     extract('Contact email (optional)'),
    subscribe: /- \[x\] Subscribe me to the SilentStars/i.test(body),
  };
}

/**
 * owner/repo from what people paste: bare, or a GitHub URL with anything after the
 * name (/tree/main, ?tab=…, #readme, .git). The result ends up in workflow outputs, so
 * it only ever holds the characters GitHub allows in a name. Null when there is none.
 */
export function normalizeRepo(raw: string): string | null {
  const trimmed = raw.trim().replace(/\/$/, '');
  const m = trimmed.match(/github\.com\/([\w-]+\/[\w.-]+)/i) ?? trimmed.match(/^([\w-]+\/[\w.-]+)$/);
  return m ? m[1]!.replace(/\.git$/i, '') : null;
}
