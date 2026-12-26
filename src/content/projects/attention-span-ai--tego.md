---
repo: "Attention-Span-AI/Tego"
name: "Tego"
description: "Tego limits what any AI agent can touch on Linux, and records every run. Rules for MCP servers, CI jobs, Python workers, 24/7 assistants and coding agents, enforced by the kernel."
readmeQualityOk: true
url: "https://github.com/Attention-Span-AI/Tego"
homepage: "https://attention-span.ai"
language: "Go"
languages: ["Go"]
languagePcts: [84]
topics: ["agent-security", "ai-agents", "audit-log", "bpf-lsm", "claude-code", "codex", "ebpf", "golang", "landlock", "linux"]
stars: 28
forks: 3
openIssues: 27
closedIssues: 117
watchers: 1
contributors: 4
recentReleases: 9
createdAt: "2026-11-02T04:59:42Z"
lastCommitAt: "2026-12-26T10:28:52Z"
lastReleaseAt: "2026-12-04T09:16:36Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 93
undervaluedScore: 49
maintainers: ["Mahd1exo", "Panizghi"]
openGraphImageUrl: "https://opengraph.githubassets.com/a45d24a515fde9d2847f284f44ce209c011533022cbe35605b3137ef15b53f2c/Attention-Span-AI/Tego"
discussionCount: 0
---

An AI agent on your computer runs as you. It can read your keys, change every file you can change and send data anywhere,
and one mistake or one malicious web page is enough to make it do so.

Tego starts the agent under a short list of rules that you can read. The Linux kernel and Tego hold those rules from
outside the agent, so nothing the agent is told can switch them off. Every session leaves a record of what the agent did
and what it was refused.

## Quickstart

### 1. Install

On **Linux** or **macOS**, in a terminal, without `sudo`:

```sh
curl -fsSL https://github.com/Attention-Span-AI/Tego/releases/latest/download/install.sh | sh
```

On **Windows**, in PowerShell:

```powershell
irm https://github.com/Attention-Span-AI/Tego/releases/latest/download/install.ps1 | iex
```
