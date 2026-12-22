---
repo: "MohibShaikh/clawvet"
name: "clawvet"
description: "Offline AST security scanner & install gate for AI agent skills, rules, hooks, and MCP configs (OpenClaw, Claude Code, Cursor, Codex, Windsurf). Catches credential theft, RCE, and rug-pull updates."
readmeQualityOk: true
url: "https://github.com/MohibShaikh/clawvet"
homepage: "https://clawvet.vercel.app"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [90]
topics: ["agent-security", "claude-code", "codex", "cursor", "mcp", "openclaw", "prompt-injection", "static-analysis", "supply-chain-security", "tree-sitter"]
stars: 16
forks: 3
openIssues: 0
closedIssues: 3
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-02-25T09:37:34Z"
lastCommitAt: "2026-12-22T08:56:14Z"
lastReleaseAt: "2026-07-27T07:39:32Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 64
maintainers: ["MohibShaikh"]
openGraphImageUrl: "https://opengraph.githubassets.com/89cd3534dfc14cb356dbae69c775fb287cc21254de979c1c471de8f4ade6b90e/MohibShaikh/clawvet"
discussionCount: 0
---

# ClawVet

ClawVet checks AI agent skills before you install them. It reads the skill and its scripts, looks for password theft, hidden instructions, code that takes over your machine and similar tricks, and gives you a grade.

It works with OpenClaw, Claude Code, Codex, Cursor, Windsurf and Gemini CLI. It runs on your computer and uploads nothing unless you turn on an online check.

**[Try it in your browser](https://clawvet.vercel.app/)**, no install needed.

## Quick start

```bash
npm install -g clawvet        # install
clawvet scan ./my-skill/      # check one skill
clawvet audit --summary       # check everything already on your machine
```

To check a skill from ClawHub before you install it, run `clawvet scan weather-forecast --remote`.

## What the result means

| Grade | Risk score | What the install gate does |
|---|---|---|
| A or B | 0 to 25 | Allows it |
| C or D | 26 to 75 | Stops and asks you |
| F | 76 to 100 | Blocks it |
