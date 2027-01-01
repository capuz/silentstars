---
repo: "codekiln/logseq-encode-garden"
name: "logseq-encode-garden"
description: "codekiln's knowledge garden"
readmeQualityOk: true
url: "https://github.com/codekiln/logseq-encode-garden"
homepage: "https://codekiln.github.io/logseq-encode-garden/"
language: "Alloy"
languages: ["Alloy"]
languagePcts: [97]
topics: ["ai", "logseq", "pkm", "python"]
stars: 13
forks: 1
openIssues: 26
closedIssues: 195
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2025-01-30T11:59:26Z"
lastCommitAt: "2027-01-01T11:43:16Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 98
undervaluedScore: 72
maintainers: ["codekiln"]
openGraphImageUrl: "https://opengraph.githubassets.com/9381d1fcde924382f82157a1e89095d6f7af1c0bfacdde8f8e125a90c46efceb/codekiln/logseq-encode-garden"
---

# [logseq-encode-garden](https://codekiln.github.io/logseq-encode-garden/)

My little [Knowledge Garden](https://codekiln.github.io/logseq-encode-garden/#/page/knowledge%2Fgarden)

First-time setup: `mise run setup`. It installs the pinned tools and the Git hooks
and generates each AI tool's config; it is safe to rerun.

## Ask My Agent Anything About Me

Want to get to know me? Clone this repo and ask my agent questions about me,
answered from the garden's own pages and journals:

```bash
mise run ask-my-agent-anything-about-me
```

That asks which AI agent you have — Claude Code, Codex, Cursor, GitHub Copilot,
or any other AGENTS.md-compatible agent — sets up that tool's skill, and starts
it. The choices are the garden's rulesync targets; skip the prompt with
`--tool claudecode|codexcli|cursor|copilot|agentsskills`. GitHub Copilot has a
free tier; the others need a paid plan.

No [mise](https://mise.jdx.dev/)? Open this folder in any of those tools and just
ask — the AI configuration ships with the garden, including an
`ask-my-agent-anything-about-me` skill that teaches the agent how to answer and
cite its sources.
