---
repo: "KerpetenSH/kerpeten"
name: "kerpeten"
description: "AI code reviewer for the command line: one model finds issues in your branch, a second one tries to refute each finding, and a scorer ranks what is left."
readmeQualityOk: true
url: "https://github.com/KerpetenSH/kerpeten"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["ai-agents", "ai-code-review", "bun", "cli", "code-review", "developer-tools", "llm", "typescript"]
stars: 10
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-27T18:42:14Z"
lastCommitAt: "2026-12-29T17:40:09Z"
lastReleaseAt: "2026-12-03T19:27:37Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 50
maintainers: ["LibirSoft", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/0701842ceb3577d296af30236d21a607a20c8dd2cf85166f9e83baf297cc1c26/KerpetenSH/kerpeten"
---

## What is it?

Kerpeten reviews the changes on your branch and tells you what is wrong with them.

1. The **reviewer** reads the diff and traces the changes through your code. It revisits ranges without a finding and looks for independent failures in the same session.
2. The **judge** checks each claim against the code without seeing the proposed fix. Kerpeten scores the result.
3. The reviewer checks the proposed comments together in a separate session without tools. It can set aside preferences and incidental remarks. Verified project rules, open questions, scores and verdicts stay intact.

The extra checks use your existing models and can increase token usage. The final check appears as a separate `judge` usage entry with the reviewer's model. Run `kerpeten review --dry-run --json` to see all findings, including comments kept as `stored` with an `audit_reason` of `preference` or `incidental`.
