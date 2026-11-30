---
repo: "fcakyon/labrat"
name: "labrat"
description: "PhD Research Skills for AI Agents: paper reproduction, experiment design, paper review, result comparison and more."
readmeQualityOk: true
url: "https://github.com/fcakyon/labrat"
language: "Python"
languages: ["Python", "TeX"]
languagePcts: [72, 22]
topics: ["academic", "claude-code", "phd", "research", "agents", "ai", "claude", "hooks", "mcp", "plugin"]
stars: 493
forks: 42
openIssues: 0
closedIssues: 1
watchers: 2
contributors: 2
recentReleases: 3
createdAt: "2026-03-11T07:08:30Z"
lastCommitAt: "2026-11-30T19:31:39Z"
lastReleaseAt: "2026-11-28T19:32:40Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 86
undervaluedScore: 24
maintainers: ["fcakyon"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1178594867/80a5aec7-f91b-4cd0-bdb0-ddfc4b629d06"
---

Lab Rat teaches your AI coding agent to work like a careful ML researcher: reproduce papers, launch and compare runs at the same epoch, and check every claim before it costs you weeks of compute.

Built by [Fatih Cagatay Akyon](https://scholar.google.com/citations?user=RHGyDE0AAAAJ) (PhD in AI, 2500+ citations, 5 patents) from 2200+ Claude Code and Codex sessions. Every guardrail traces to a real mistake.

## Install

```sh
claude plugin marketplace add fcakyon/labrat
claude plugin install labrat@labrat
```

Update with `claude plugin update labrat@labrat`.

Coming from phd-skills? Remove it first with `claude plugin uninstall phd-skills@phd-skills` and `claude plugin marketplace remove phd-skills`.

Open **Customize**, then **Plugins**. Select **Add**, then **Add marketplace**, choose **Add from a repository** and enter `fcakyon/labrat`. Install Lab Rat from the **Discover** tab.

Needs a paid plan. Chat runs the skills. The plugin also syncs to Claude Code when you sign in there with the same account.

```sh
codex plugin marketplace add fcakyon/labrat
codex plugin add labrat@labrat
```

Update with `codex plugin marketplace upgrade labrat`.
