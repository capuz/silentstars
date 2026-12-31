---
repo: "adeonir/agent-skills"
name: "agent-skills"
description: "A personal collection of skills for AI coding agents"
readmeQualityOk: true
url: "https://github.com/adeonir/agent-skills"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [68, 30]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-02-09T12:46:24Z"
lastCommitAt: "2026-12-31T11:27:03Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 59
maintainers: ["adeonir"]
openGraphImageUrl: "https://opengraph.githubassets.com/5538dfd6e36ec90c5ff76db54ab7c8a10aee814b1a5f238c5a2c0bde12c01e7d/adeonir/agent-skills"
---

# Agent Skills

A personal collection of skills for AI coding agents. Each skill packages instructions, references, and workflows that extend agent capabilities beyond their defaults.

## What are Skills?

Skills are packaged instructions that teach AI agents new workflows and specialized knowledge. Think of them as plugins — a `SKILL.md` file with YAML frontmatter tells the agent when to activate, and markdown content tells it what to do. Supporting files (references, templates, scripts) are loaded on demand to keep context usage minimal.

Skills follow the [Agent Skills](https://agentskills.io) open standard, which originated in Claude Code and has been adopted across all major AI coding agents.

## Installation

Install any skill with a single command using the [Skills CLI](https://skills.sh):

```bash
npx skills add adeonir/agent-skills
```

Or install a single skill:

```bash
npx skills add adeonir/agent-skills/<skill-name>
```
