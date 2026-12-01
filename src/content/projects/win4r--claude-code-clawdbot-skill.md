---
repo: "win4r/claude-code-clawdbot-skill"
name: "claude-code-clawdbot-skill"
description: "A Clawdbot skill to run Claude Code (Anthropic) on the host via the claude CLI (Agent SDK)."
readmeQualityOk: true
url: "https://github.com/win4r/claude-code-clawdbot-skill"
homepage: "https://www.bilibili.com/video/BV1X4wAzEEMe/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 124
forks: 35
openIssues: 2
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-01-30T07:52:25Z"
lastCommitAt: "2026-12-01T09:02:27Z"
status: "thriving"
tags: []
healthScore: 58
undervaluedScore: 15
maintainers: ["win4r"]
openGraphImageUrl: "https://opengraph.githubassets.com/c01bb9370afbc9b5609b2b485c8dd1b20360305bb9ecf807d97ca26c651f2768/win4r/claude-code-clawdbot-skill"
---

> **Important**
>
> 🚀 **我正在参加「B站AI创造公开赛」，会在 B 站持续更新自己的 Build in Public 过程，来 B 站看我的 AI 作品吧。**

# [🚀观看我的哔哩哔哩视频](https://www.bilibili.com/video/BV1X4wAzEEMe/)

# claude-code-clawdbot-skill

A **Clawdbot skill** to run **Claude Code** (Anthropic) on the host via the `claude` CLI (Agent SDK).

This repo provides:
- `SKILL.md`: how Clawdbot should use this skill
- `scripts/claude_code_run.py`: a small wrapper that runs `claude -p ...` through a pseudo-terminal to avoid non-TTY hangs

## Why a wrapper?

Claude Code can behave differently when there is no TTY. In automation (e.g., cron / headless runners), `claude -p` may hang.
This wrapper uses `script -q -c ... /dev/null` to allocate a pseudo-terminal.

## Requirements

- Claude Code installed on the same host
- `claude` binary available (default expected: `/home/ubuntu/.local/bin/claude`)

Check:
```bash
claude --version
```

## Usage

Basic headless prompt:
```bash
./scripts/claude_code_run.py -p "Return only the single word OK." --permission-mode plan
```

Allow tools (least privilege recommended):
```bash
./scripts/claude_code_run.py \
  -p "Run tests and fix failures" \
  --allowedTools "Bash,Read,Edit"
```
