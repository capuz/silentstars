---
repo: "ArtificialAnalysis/optima"
name: "optima"
description: "Optima by Artificial Analysis"
readmeQualityOk: true
url: "https://github.com/ArtificialAnalysis/optima"
language: "Python"
languages: ["Python", "Shell", "PowerShell"]
languagePcts: [53, 26, 22]
stars: 17
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-08-06T03:51:32Z"
lastCommitAt: "2026-12-16T01:03:11Z"
lastReleaseAt: "2026-12-16T00:59:06Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 63
undervaluedScore: 21
maintainers: ["andrewhchang", "declanjackson"]
openGraphImageUrl: "https://opengraph.githubassets.com/1ac079956fd82c8ad6faf20edd97f24a6344d60ff4019c2876bac2efcb1fd58b/ArtificialAnalysis/optima"
---

# Optima skills

Agent skills for building custom benchmarks on the [Artificial Analysis Eval
Platform](https://artificialanalysis.ai/optima).

## Install

```sh
curl -fsSL https://raw.githubusercontent.com/ArtificialAnalysis/optima/main/install.sh | sh
```

Installs into `~/.claude/skills/` and `~/.codex/skills/` — whichever exist,
Claude Code by default. Running `./install.sh` from a clone installs the
local copy instead of downloading.

Then ask your agent to "make an eval" and it will pick the skill up.

## Skills

| Skill | What it does |
| --- | --- |
| [`optima-eval-prep`](https://github.com/ArtificialAnalysis/optima/blob/HEAD/skills/optima-eval-prep/SKILL.md) | Turns the user's own work — a repo, a folder of documents or tickets, or the current conversation — into a staged source bundle: real task instances, ground-truth notes with evidence, and the documents behind them, packaged as a ZIP for the platform's **Describe your use case** screen. The platform's build agent designs the benchmark from it. |
