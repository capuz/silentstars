---
repo: "franklywatson/claude-rig"
name: "claude-rig"
description: "A cockpit for your Claude Code stack — detects whichever of rtk, jcodemunch, graphify, Headroom & superpowers you've installed and wires them into one panel: plug-and-play detection, programmatic tool routing, enforced skill chains, and a single pane of savings."
readmeQualityOk: true
url: "https://github.com/franklywatson/claude-rig"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["ai-agents", "claude-code", "developer-tools", "hooks", "llm", "typescript", "agent-loop", "skills"]
stars: 16
forks: 5
openIssues: 4
closedIssues: 78
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2026-03-31T22:51:02Z"
lastCommitAt: "2026-12-09T17:13:56Z"
lastReleaseAt: "2026-04-24T03:59:49Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 98
undervaluedScore: 56
maintainers: ["franklywatson", "github-actions[bot]", "Ldaco"]
openGraphImageUrl: "https://opengraph.githubassets.com/e581709a405ecd1a1b65488d9fe9f21bd6fc89f01c6f0484fd65cdfbe71ae171/franklywatson/claude-rig"
---

# rig

A cockpit for your [Claude Code](https://claude.ai/code) tooling stack.
[rtk](https://github.com/rtk-ai/rtk),
[jcodemunch](https://github.com/jgravelle/jcodemunch-mcp),
[graphify](https://github.com/Graphify-Labs/graphify),
[Headroom](https://github.com/chopratejas/headroom), and
[superpowers](https://github.com/obra/superpowers) are each excellent
instruments on their own — rig is the panel that wires whichever of them you
have installed into one place, with plug-and-play detection, programmatic
routing, and a single pane of visibility.

## The cockpit

Each tool in the stack answers one question well: rtk (cheap shell output),
jcodemunch (what exists in the code), graphify (how it connects), Headroom
(context compression), superpowers (process discipline). Run them separately
and you carry the integration burden — remembering which is installed, which
to reach for, and what each is saving you. Rig carries it instead:
