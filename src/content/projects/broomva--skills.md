---
repo: "broomva/skills"
name: "skills"
description: "Agent skills monorepo following the agentskills.io spec (120+ skills across 23 categories) for Claude Code, Codex, Cursor, Gemini CLI, Goose, and Copilot. Install: npx skills add broomva/skills --skill <name>."
readmeQualityOk: true
url: "https://github.com/broomva/skills"
homepage: "https://skills.sh/broomva/skills"
language: "Python"
languages: ["Python"]
languagePcts: [68]
topics: ["agent-skills", "ai-agents", "claude-code", "mcp", "remotion", "skills", "skills-sh", "bstack-research", "agentskills", "anthropic"]
stars: 7
forks: 1
openIssues: 3
closedIssues: 6
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-03-17T22:58:07Z"
lastCommitAt: "2026-12-04T19:52:57Z"
lastReleaseAt: "2026-06-14T03:55:14Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 92
undervaluedScore: 63
maintainers: ["broomva"]
openGraphImageUrl: "https://opengraph.githubassets.com/95b0f2936a6e0ffd422216ba669b568b840c304bf8d26b5bcd5ffb759b9f3577/broomva/skills"
---

# Skills

A curated monorepo of [Agent Skills](https://agentskills.io/specification) — 122 Tier-2 skills (the catalog is one of them) + the showcase renderer. Compatible with Claude Code, Codex, Cursor, Gemini CLI, Goose, Copilot, and any agent that consumes the `SKILL.md` standard.

Layout: **no root `SKILL.md`** (the README is the discovery surface). Skills are bucketed by single-noun **category** at `skills/<category>/<name>/SKILL.md` (depth-2). skills.sh discovers depth-2 by default — **requires CLI ≥ v1.5.8** — and `--skill <name>` resolves path-independently, so install commands don't reference the category.

## Quick install

```bash
# List everything in the monorepo
npx skills add broomva/skills --list

# Install a specific Tier-2 skill
npx skills add broomva/skills --skill handoff
npx skills add broomva/skills --skill make-spec

# The catalog skill itself (browse-the-inventory surface)
npx skills add broomva/skills --skill skills-catalog

# Install everything (use sparingly — large prompt-budget footprint)
npx skills add broomva/skills --skill '*'
```
