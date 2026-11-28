---
repo: "maloqab/superpowers-openclaw"
name: "superpowers-openclaw"
description: "Bring superpowers development workflow skills to OpenClaw multi-agent systems"
readmeQualityOk: true
url: "https://github.com/maloqab/superpowers-openclaw"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
topics: ["agent-skills", "ai-agents", "openclaw", "superpowers", "tdd"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-02-25T15:40:37Z"
lastCommitAt: "2026-11-28T12:06:21Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 70
undervaluedScore: 24
maintainers: ["maloqab"]
openGraphImageUrl: "https://opengraph.githubassets.com/1ef98e2b873f5910c9ebb36c28956519e75fc6ff66e09b599b5cc40b3326023f/maloqab/superpowers-openclaw"
---

# Superpowers for OpenClaw

Install all 14 [obra/superpowers](https://github.com/obra/superpowers) workflow skills into [OpenClaw](https://openclaw.ai)'s native skill system.

Superpowers ships structured workflows for brainstorming, planning, TDD, debugging, and code review across Claude Code, Cursor, Codex, and OpenCode. This repo wires those same 14 `SKILL.md` skills into OpenClaw, along with role templates for multi-agent setups and a `.openclaw/` adapter structured for upstreaming.

## Quick start

```bash
git clone https://github.com/maloqab/superpowers-openclaw.git
cd superpowers-openclaw
./install.sh
openclaw gateway restart
```

Verify that OpenClaw picked them up:

```bash
openclaw skills list | grep openclaw-managed
```

## How it works

OpenClaw scans `~/.openclaw/skills/` at boot for directories containing `SKILL.md` files with YAML frontmatter. `./install.sh` clones `obra/superpowers` into `~/.openclaw/superpowers/` and symlinks each skill into `~/.openclaw/skills/`, so OpenClaw loads them natively as `openclaw-managed` skills.
