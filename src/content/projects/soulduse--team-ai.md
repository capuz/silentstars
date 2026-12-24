---
repo: "soulduse/team-ai"
name: "team-ai"
description: "Multi-account relay and TUI for Claude Code and Codex CLI"
readmeQualityOk: true
url: "https://github.com/soulduse/team-ai"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
stars: 76
forks: 9
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-08-07T04:20:30Z"
lastCommitAt: "2026-12-24T12:33:09Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 35
maintainers: ["soulduse", "doscode-kr", "PepperJeon"]
openGraphImageUrl: "https://opengraph.githubassets.com/13fbd374a389c8f39dfbfdd816b7bcdd8eae1bb2a4352eb5527bb418c20f2172/soulduse/team-ai"
---

# TeamAI

**English** · [한국어](https://github.com/soulduse/team-ai/blob/HEAD/README.ko.md) · [日本語](https://github.com/soulduse/team-ai/blob/HEAD/README.ja.md) · [中文](https://github.com/soulduse/team-ai/blob/HEAD/README.zh-CN.md) · [Español](https://github.com/soulduse/team-ai/blob/HEAD/README.es.md)

TeamAI is a local multi-account relay for **Claude Code**, the official **Codex CLI** and the official **Grok CLI**. It keeps a separate account pool for each provider and retries a request with another account when the selected subscription is unavailable or out of quota.

> TeamAI is an independent open-source project. It is not affiliated with Anthropic, OpenAI, xAI, or the unrelated service at teamai.com.

## Requirements

- Node.js 20+
- macOS, Linux, or Windows
- `claude` and/or `codex` installed separately
- Your own Claude Pro/Max/Ultra, ChatGPT Codex or SuperGrok subscription accounts

## Install

```bash
git clone https://github.com/soulduse/team-ai.git
cd team-ai
./scripts/install.sh
```
