---
repo: "Kasempiternal/K-stack"
name: "K-stack"
description: "Claude-only engineering stack for Claude Code: a rigorous mode, per-role Sonnet/Opus effort routing, focused skills, and daily-driver hooks."
readmeQualityOk: true
url: "https://github.com/Kasempiternal/K-stack"
homepage: "https://kasempiternal.github.io/K-stack/"
language: "JavaScript"
languages: ["JavaScript", "Python"]
languagePcts: [67, 22]
topics: ["ai-agents", "claude", "claude-code", "code-review", "automation", "claude-code-plugin", "codex", "developer-tools", "mcp", "multi-agent-systems"]
stars: 17
forks: 4
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2025-07-04T17:59:45Z"
lastCommitAt: "2026-12-06T12:21:48Z"
lastReleaseAt: "2026-02-20T10:33:25Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 57
maintainers: ["Kasempiternal"]
openGraphImageUrl: "https://opengraph.githubassets.com/384e0347cb044e267cb238bcfb1705b3ac9c49ac141718fa9dc0ba6eb057aed5/Kasempiternal/K-stack"
discussionCount: 0
---

# K-stack

A Claude-only engineering stack for Claude Code: a rigorous working mode, per-role Haiku/Sonnet/Opus effort routing, focused skills, and daily-driver hooks.

K-stack is my personal Claude Code stack, and the next version of what used to be Claude Agent System (CAS). I merged the parts of CAS I still use every day (Spectre research, the safety hooks, the Codex and Cursor delegation skills) with my global setup (e2e QA through AgentController, notifications, commit guards). I removed the routers and swarm wrappers that current models no longer need. I also brought in the working mode and playbooks from [pstack](https://github.com/cursor/plugins/tree/main/pstack) by Lauren Tan (MIT), and rebuilt them around Claude-only Sonnet and Opus routing.

## Install

```
/plugin marketplace add Kasempiternal/K-stack
/plugin install kstack@k-stack
/kstack:k-setup
/kstack:k-mode
```

`k-setup` writes a managed `kstack-routing` block into `~/.claude/CLAUDE.md` and asks for a preset. `k-mode` starts the mode.
