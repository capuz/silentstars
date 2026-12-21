---
repo: "vmitro/bukowski"
name: "bukowski"
description: "A multi-pane pager for Claude Code, OpenAI Codex and Google Gemini with unified, scroll-bug-reduced frontend!"
readmeQualityOk: true
url: "https://github.com/vmitro/bukowski"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [99]
stars: 13
forks: 2
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2025-12-08T09:47:32Z"
lastCommitAt: "2026-12-21T11:00:16Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 66
undervaluedScore: 51
maintainers: ["vmitro"]
openGraphImageUrl: "https://opengraph.githubassets.com/7a1a48d7d064071c8ddf2ed14cd72f1f7653a731513e365e2cb0d3a41ec1cd92/vmitro/bukowski"
---

# bukowski

A terminal multiplexer for AI coding agents. Run several agents (Claude Code, Codex, Gemini) side by side in split panes, drive them with one keyboard, and let them talk to each other over a structured message bus.

It looks like tmux with vim navigation, but the point is the parts tmux doesn't have: a render pipeline built for high-volume agent output, a FIPA ACL messaging layer so agents coordinate without you copy-pasting between panes, a shared project dashboard, and federation so separate bukowski instances on a machine see each other's agents.

## Why the rendering is different

Coding agents are full-screen TUI programs. They repaint constantly — spinners, status lines, cursor jumps, tool-use output — and a naive multiplexer forwards every intermediate state straight to your terminal, which trashes the scrollback and flickers.

bukowski never writes agent output to stdout directly. Each agent's PTY feeds an off-screen xterm buffer. On every frame the compositor:
