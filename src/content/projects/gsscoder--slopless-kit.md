---
repo: "gsscoder/slopless-kit"
name: "slopless-kit"
description: "Claude Code agents for software engineering"
readmeQualityOk: true
url: "https://github.com/gsscoder/slopless-kit"
language: "Python"
languages: ["Python", "HTML"]
languagePcts: [77, 23]
topics: ["agents", "ai", "claude", "claude-code", "software-development", "software-engineering"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2025-12-18T17:06:51Z"
lastCommitAt: "2026-12-29T13:13:13Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 70
maintainers: ["gsscoder"]
openGraphImageUrl: "https://opengraph.githubassets.com/afc132c39e544992f4620a9d97191aa3eb54c86d8ebbec07135d0c95fd63458c/gsscoder/slopless-kit"
---

# Slopless Kit

> **Note**
>
> This repo was renamed from `claude-coding-agents` to `slopless-kit`. If you deployed its assets with [`cadep`](https://github.com/gsscoder/coding-agent-deployer), change the source URL (your alias stays the same):
>
> ```bash
> cadep repo list    # find your alias
> cadep repo set-url <alias> gsscoder/slopless-kit
> ```

> **Important**
>
> The [Wiki](https://github.com/gsscoder/slopless-kit/wiki) is now complete and up to date. Read it for a deeper understanding of the agents and skills

Role-scoped subagents and skills for code analysis, planning, implementation, review, and testing. Each one has a narrow scope, the minimum tool grants, and explicit "Not for" boundaries. They are mainly tested on [Claude Code](https://claude.com/claude-code).

**Every definition is linted.** A mistake in the frontmatter can make Claude Code skip an agent or ignore a setting, with no visible error. [Automated tests](#running-the-tests) check each agent and skill against the Claude Code spec and the rules of this repo, and run the official `claude plugin validate`
