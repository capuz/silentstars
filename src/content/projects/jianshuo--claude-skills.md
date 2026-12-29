---
repo: "jianshuo/claude-skills"
name: "claude-skills"
description: "13 Claude Code skills for video production (transcribe / translate / dub / multicam / subtitles / reframe) + WeChat publishing. Compatible with Claude Code, OpenAI Codex CLI, Cursor, Gemini."
originalDescription: "13 Claude Code skills for video production (transcribe / translate / dub / multicam / subtitles / reframe) + WeChat publishing. Compatible with Claude Code, OpenAI Codex CLI, Cursor, Gemini."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/jianshuo/claude-skills"
language: "JavaScript"
languages: ["JavaScript", "Python"]
languagePcts: [42, 35]
topics: ["agent-skills", "ai-agent", "claude", "claude-code", "claude-skills", "codex", "codex-skills", "dubbing", "ffmpeg", "multicam"]
stars: 152
forks: 25
openIssues: 0
closedIssues: 0
watchers: 3
contributors: 2
recentReleases: 0
createdAt: "2026-05-11T10:55:36Z"
lastCommitAt: "2026-12-29T17:08:06Z"
status: "thriving"
tags: []
healthScore: 69
undervaluedScore: 30
maintainers: ["jianshuo", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/4d9362f6fed95375ef64d3b8a4cc3fbe9c91868c62e74dc31ce0f16da1c91da3/jianshuo/claude-skills"
---

# claude-skills

Skills I use day to day in Claude Code, by [王建硕](https://github.com/jianshuo).

> Auto-mirrored from `~/.claude/skills/` by a PostToolUse hook —
> Each time I edit a `wjs-*` skill, its directory is rsynced here and pushed to GitHub.
> Hook source: `~/.claude/skills-publish-hook.sh`

## Prerequisite: Install Claude Code / Install Claude Code

These skills run inside [Claude Code](https://claude.com/code), so install Claude Code first.

```bash
# Option 1: global npm install (recommended, requires Node.js ≥ 18)
npm install -g @anthropic-ai/claude-code
claude            # start

# Option 2: no install, run once with npx
npx @anthropic-ai/claude-code

# Option 3: native install script (no Node.js needed)
# macOS / Linux
curl -fsSL https://claude.ai/install.sh | bash
# Windows (PowerShell)
irm https://claude.ai/install.ps1 | iex
```

Once installed, run `claude` in any project directory. On first launch you'll be guided through login (Claude account or API key).
Upgrade: `claude update` (native install) or `npm update -g @anthropic-ai/claude-code` (npm install).
