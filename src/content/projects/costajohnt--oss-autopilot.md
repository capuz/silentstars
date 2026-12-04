---
repo: "costajohnt/oss-autopilot"
name: "oss-autopilot"
description: "Claude Code plugin: AI-powered autopilot for managing open source contributions. Track PRs, respond to maintainers, discover issues, maintain velocity."
readmeQualityOk: true
url: "https://github.com/costajohnt/oss-autopilot"
homepage: "https://github.com/costajohnt/oss-autopilot#readme"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [97]
topics: ["claude-code", "cli", "developer-tools", "github", "open-source", "typescript", "ai-agent", "anthropic", "pr-management", "claude-code-plugin"]
stars: 30
forks: 5
openIssues: 12
closedIssues: 763
watchers: 0
contributors: 6
recentReleases: 0
createdAt: "2026-01-05T16:52:46Z"
lastCommitAt: "2026-12-04T20:29:56Z"
lastReleaseAt: "2026-02-24T17:17:13Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 59
maintainers: ["costajohnt", "dependabot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1128452273/7ed16da0-3110-49f2-bd84-14d4fc4cccf0"
discussionCount: 0
---

---

Getting a PR merged as an outside contributor depends on more than the code: picking an issue the maintainers actually want fixed, in a repo that reviews outside work, then keeping up with the review until it lands. OSS Autopilot helps with each part.

- **Finds issues likely to get merged.** Search scores each candidate on your history with the repo (past merges and closures), the maintainers' recent activity, review speed and merge rate, and whether the repo has contribution guidelines. Issues that are already claimed or have a linked PR are filtered out. See [Finding new issues](#finding-new-issues).
- **Keeps your open PRs moving.** Every open PR you have is checked and sorted into what needs you (changes requested, an unanswered maintainer comment, failing CI, a merge conflict) and what is waiting on someone else, so replies go out promptly and branches don't go stale. See [The daily check](#the-daily-check).
- **Shows all of it in a dashboard.** PRs by status, contribution charts, and controls to shelve or re-prioritize. See [Dashboard](#dashboard).
- **Learns how each repo wants code written.** Maintainers have different preferences.
