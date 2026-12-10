---
repo: "shipmill/shipmill"
name: "shipmill"
description: "The open-source AI software factory for GitHub: agents triage issues and land PRs; release lanes publish, deploy, and roll back by policy"
readmeQualityOk: true
url: "https://github.com/shipmill/shipmill"
homepage: "https://shipmill.github.io/shipmill/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["ai-agents", "changelog", "claude-code", "continuous-delivery", "devops", "github-actions", "issue-triage", "python", "release-automation", "semantic-versioning"]
stars: 6
forks: 0
openIssues: 133
closedIssues: 1136
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-10-03T07:02:58Z"
lastCommitAt: "2026-12-10T15:42:07Z"
lastReleaseAt: "2026-10-04T16:16:10Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 97
undervaluedScore: 65
maintainers: ["shipmill-romamo[bot]", "github-actions[bot]", "romamo"]
openGraphImageUrl: "https://opengraph.githubassets.com/8c0fcd2293d064169ed8d9b29aedc43fed460a9dd53f7e021d649291e0de9e53/shipmill/shipmill"
---

# shipmill

**The open-source AI software factory for GitHub.** Agents triage your issues, fix them,
and land the pull requests; release lanes cut, publish, deploy, and roll back by a policy
you write. Everything runs on GitHub, and you stay in charge.

```
issue ─▶ triage ─▶ fix ─▶ review & land ─▶ release ─▶ deploy ─▶ watch
          agent     agent      agent         policy     policy    agent
```

## Why shipmill

Coding agents can write a fix. Getting that fix to users is the rest of the work: deciding
which issues deserve one, reviewing the pull request, waiting for green CI, cutting a
release, publishing it, telling the reporter, and noticing when production breaks.
shipmill does that rest, end to end, on any GitHub repository.
