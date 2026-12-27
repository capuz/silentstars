---
repo: "matthewzammit/skills"
name: "skills"
description: "Agent skills for product teams building with AI agents: build your Figma from your codebase, keep your product to a quality standard, prepare a summary of what was built, find what slows down your CI and agents, make your agent's next session go better, and review every change for security, accessibility and quality."
readmeQualityOk: true
url: "https://github.com/matthewzammit/skills"
homepage: "https://skills.sh/matthewzammit/skills"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["agent-skills", "claude-code", "design-system", "figma", "skills", "ci", "codex", "cursor", "developer-experience", "github-actions"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-10-27T13:07:54Z"
lastCommitAt: "2026-12-27T18:26:04Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 49
maintainers: ["matthewzammit"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1435744602/848ff7dd-5837-47e5-8001-03089354d700"
---

# Skills for product teams building with AI agents

Ready-made workflows for design, quality, code review and team updates. Each one comes from shipping a real app with
AI agents.

Each skill is a folder: a `SKILL.md` your agent follows, and a `README.md` for you. They ask before they change
anything and check their own work. They work in Claude Code, Cursor, Codex and [other agents](https://skills.sh).

## Skills

**Design**

**Product**

**Engineering**

More are on the way. Watch the repo to hear when they land.

## Install (30 seconds)

**Any agent** (Claude Code, Cursor, Codex and more):

```bash
npx skills add matthewzammit/skills
```

It asks which skills you want, which agents, and where: this project only, or global (every project on your
computer).

**Updates:** run the same command again.

**Or as a Claude Code plugin**, in one command:

```bash
claude plugin install matthewzammit-skills --marketplace matthewzammit/skills
```

On Claude Code older than v2.1.292, add the marketplace first, then install:

```bash
claude plugin marketplace add matthewzammit/skills
claude plugin install matthewzammit-skills@matthewzammit
```
