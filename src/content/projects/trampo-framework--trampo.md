---
repo: "trampo-framework/trampo"
name: "trampo"
description: "A toolbox your team builds for working with AI coding agents. People approve, and the knowledge stays with the team."
readmeQualityOk: true
url: "https://github.com/trampo-framework/trampo"
language: "Python"
languages: ["Python"]
languagePcts: [98]
topics: ["ai-agents", "approval-workflow", "claude-code", "claude-code-plugins", "developer-workflow", "engineering-process", "human-in-the-loop", "knowledge-management", "runbooks"]
stars: 9
forks: 6
openIssues: 24
closedIssues: 103
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-27T02:58:44Z"
lastCommitAt: "2026-12-22T20:00:55Z"
lastReleaseAt: "2026-12-16T07:35:01Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "release_machine", "under_pressure", "fork_magnet"]
healthScore: 95
undervaluedScore: 66
maintainers: ["kanema", "eduardokanema"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1473911047/89dc2f80-8a50-4ccd-85e3-59b7bb098284"
discussionCount: 0
---

Trampo is for a tech lead and a team who work with coding agents in Claude Code. It gives them one shared way of
working, kept as plain files in their own git repository: what the agents know about each system, the steps they
follow, the checks they must pass, and the record of every decision. It starts with one project and grows as the
team does.

## Get started

You need Claude Code, Python 3.12 or later and git 2.31 or later, on macOS or Linux ([what is supported](https://github.com/trampo-framework/trampo/blob/HEAD/docs/supported.md)).

```bash
claude plugin marketplace add trampo-framework/trampo
claude plugin install trampo@trampo
```

Then, in Claude Code:
