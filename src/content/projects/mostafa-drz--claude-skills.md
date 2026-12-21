---
repo: "mostafa-drz/claude-skills"
name: "claude-skills"
description: "Collection of Claude Code and Claude Desktop skills for developer workflows, automation, and productivity"
readmeQualityOk: true
url: "https://github.com/mostafa-drz/claude-skills"
language: "HTML"
languages: ["HTML", "Python"]
languagePcts: [74, 26]
topics: ["ai-tools", "automation", "claude", "claude-code", "claude-skills", "developer-tools", "productivity", "agent-skills", "agentskills", "claude-ai"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-02-17T20:39:29Z"
lastCommitAt: "2026-12-21T19:48:52Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 81
undervaluedScore: 34
maintainers: ["mostafa-drz"]
openGraphImageUrl: "https://opengraph.githubassets.com/5eace1e597de7e9e531fb0b17c1a426c36a83da454072b7d4c4f9d0803bfa059/mostafa-drz/claude-skills"
---

# Claude Skills

Mostafa's Claude skills for developer workflows and everyday life. Each one is an
[Agent Skills](https://agentskills.io/specification) folder, a `SKILL.md` plus the files it
uses, so they work in Claude Code, Claude Desktop, claude.ai, and any other agent that
reads the standard.

## Install

**Claude Code: install a bundle as a plugin.** Updates come with
`claude plugin update`.

```bash
/plugin marketplace add mostafa-drz/claude-skills
/plugin install git-and-prs@mostafa-skills      # or any bundle below
```

On Claude Code 2.1.275 or later, `/plugin install git-and-prs --marketplace mostafa-drz/claude-skills`
does both steps at once, and that's the form the bundles table uses. Plugin skills are
namespaced, so `create-pr` runs as `/git-and-prs:create-pr`.

**Any agent (Codex, Cursor, Gemini CLI, Copilot, Windsurf, …): pick single skills**
with the [`skills`](https://skills.sh) CLI:

```bash
npx skills add mostafa-drz/claude-skills --list           # see what's here
npx skills add mostafa-drz/claude-skills -s whats-next    # install one
```
