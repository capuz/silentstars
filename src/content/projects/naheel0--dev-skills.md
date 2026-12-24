---
repo: "naheel0/dev-skills"
name: "dev-skills"
description: "Agent skills for developers who publish on DEV.to: draft in your voice, strip machine tells, and change a tactic only after ten audited posts."
readmeQualityOk: true
url: "https://github.com/naheel0/dev-skills"
homepage: "https://dev-skills.naheel.me"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["agent-skills", "ai-agents", "claude-code", "content-creation", "developer-tools", "devto", "opencode", "writing", "copilot", "ai-writing"]
stars: 130
forks: 1
openIssues: 0
closedIssues: 0
watchers: 5
contributors: 1
recentReleases: 4
createdAt: "2026-11-18T16:38:12Z"
lastCommitAt: "2026-12-16T15:47:28Z"
lastReleaseAt: "2026-12-03T06:43:25Z"
status: "newborn"
tags: ["solo_builder"]
healthScore: 75
undervaluedScore: 26
maintainers: ["naheel0"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1463064070/c31f3912-a02a-455d-b231-ece31362a2b2"
discussionCount: 1
promoted: true
postedAt: "2026-12-17T01:47:25.846Z"
---

# dev-skills

Agent skills for developers who publish on DEV.to: draft in your voice, strip machine tells, audit what earned attention, and change a tactic only after ten audited posts. Nine skills for OpenCode, Claude Code, and any agent that loads `SKILL.md` files.

## Install

Node is only needed for `npx`; the scripts themselves need Python 3.9+.

```bash
npx skills add naheel0/dev-skills
```

The CLI prompts for your agent and scope. To take only some skills, pass `--skill`:

```bash
npx skills add naheel0/dev-skills --skill dev-post --skill dev-learn
```

The `dev-learn` helper script ships inside that skill, so it works from the folder the CLI installs. Manual install for OpenCode, Claude Code, and Windows PowerShell is [below](#manual-install).

## What's inside

Per-skill docs - every file each skill reads and writes, its rules and its config - live at [dev-skills.naheel.me/skills](https://dev-skills.naheel.me/skills/). This README is the index.
