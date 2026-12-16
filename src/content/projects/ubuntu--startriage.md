---
repo: "ubuntu/startriage"
name: "startriage"
description: "ubuntu bug triaging and todo list keeping for arbitrary task sources"
readmeQualityOk: true
url: "https://github.com/ubuntu/startriage"
language: "Python"
languages: ["Python"]
languagePcts: [97]
stars: 5
forks: 10
openIssues: 4
closedIssues: 5
watchers: 1
contributors: 12
recentReleases: 0
createdAt: "2026-02-13T14:56:52Z"
lastCommitAt: "2026-12-16T14:45:34Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 81
undervaluedScore: 78
maintainers: ["TheJJ", "renanrodrigo", "gegarcia"]
openGraphImageUrl: "https://opengraph.githubassets.com/0020ee1352eb3eaefa1d7ede35ae9f7bd099b2b99b1764dc6b1bad322dae9b4a/ubuntu/startriage"
---

# startriage

Unified triage and housekeeping tool for Ubuntu teams, pulling Launchpad bugs, GitHub issues/PRs, Discourse topics, and proposed-migration excuses into one view (terminal, Markdown, interactive HTML, or JSON), with optional read-only AI bug analysis.

## Install & Login

```bash
snap install startriage
# or from a git checkout (add `--extra ai` for AI triage):
uv sync && uv run startriage
```

Authorize Launchpad and GitHub once:

```bash
startriage login launchpad
startriage login github
```
