---
repo: "mouadja02/skills"
name: "skills"
description: "A curated collection of agent skills for your AI agents - engineering craft, prompt engineering, design, growth marketing, ..."
readmeQualityOk: true
url: "https://github.com/mouadja02/skills"
homepage: "https://mouadja02.github.io/skills/"
language: "Python"
languages: ["Python"]
languagePcts: [73]
topics: ["agent-skills", "claude-code", "cursor-ai", "copilot", "codex"]
stars: 14
forks: 8
openIssues: 25
closedIssues: 13
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-04-28T11:24:47Z"
lastCommitAt: "2027-01-01T11:41:36Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 85
undervaluedScore: 56
maintainers: ["mouadja02", "dependabot[bot]", "jay23606"]
openGraphImageUrl: "https://opengraph.githubassets.com/a990b53a42feefbcffebd91b8207e116cf3b5e5ac7050e1ae75e5b55cca07eec/mouadja02/skills"
---

# skills

A curated collection of **828 Agent Skills** across **36 categories** for Claude Code, Cursor, and other clients that discover `SKILL.md` files recursively.

Each skill is a reusable instruction package with YAML frontmatter and an agent-readable body. Category
folders keep the repository browsable without changing recursive skill discovery.

Browse the searchable site at [mouadja02.github.io/skills](https://mouadja02.github.io/skills/), the
complete generated Markdown index at [`SKILLS.md`](https://github.com/mouadja02/skills/blob/HEAD/SKILLS.md), or the focused category indexes under
[`skills/`](https://github.com/mouadja02/skills/blob/HEAD/skills/).

## Quick Start

Install a single skill with the provided scripts.

```bash
installer="$(mktemp)"
curl -fsSL https://raw.githubusercontent.com/mouadja02/skills/main/install.sh -o "$installer"
less "$installer"  # Review the downloaded script before continuing.
bash "$installer" engineering-craft/superpowers-test-driven-development -d ~/.claude/skills
rm "$installer"
```
