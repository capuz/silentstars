---
repo: "FMXExpress/PasClaw"
name: "PasClaw"
description: "Ultra-lightweight native AI agent framework written entirely in Object Pascal for Delphi and Free Pascal, designed for performance, portability, and extensibility."
readmeQualityOk: true
url: "https://github.com/FMXExpress/PasClaw"
homepage: "https://pasclaw.dev/"
language: "Pascal"
languages: ["Pascal"]
languagePcts: [77]
topics: ["agentic-ai", "ai", "delphi", "object-pascal", "openclaw", "agent", "fpc", "openclaw-alternative", "windows", "ai-agent"]
stars: 74
forks: 19
openIssues: 0
closedIssues: 4
watchers: 5
contributors: 2
recentReleases: 3
createdAt: "2026-05-26T19:02:07Z"
lastCommitAt: "2026-12-22T20:12:29Z"
lastReleaseAt: "2026-12-20T17:28:45Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 100
undervaluedScore: 46
maintainers: ["claude", "FMXExpress"]
openGraphImageUrl: "https://opengraph.githubassets.com/44ee20093f887623b0a4231f175fe470c8fe9c1add463388ae8e1b2b5d7d6cc9/FMXExpress/PasClaw"
---

# PasClaw

PasClaw is an ultra-lightweight personal AI agent written in Delphi Object Pascal. It is a Delphi/FPC port inspired by picoclaw, with a command-line assistant, tool calling, MCP integration, an HTTP gateway, an OpenAI-compatible API surface, a small embedded web UI, scheduled tasks, skills, and channel integrations.

The main program lives at `src/pasclaw/PasClaw.dpr`. It initializes terminal color handling, prints the banner, applies timezone configuration, and dispatches into the command tree implemented under `src/cmd/`.

## Quick start

**Docker** — the fastest way to try PasClaw without building anything locally:

```sh
docker pull fmxexpress/pasclaw

# HTTP gateway + web UI on http://localhost:8088 -- onboard right in the browser.
# The image's default command already runs the gateway, so no arguments needed.
docker run -p 8088:8088 fmxexpress/pasclaw

# Interactive CLI agent (run `pasclaw onboard` inside, or set a provider key)
docker run -it fmxexpress/pasclaw agent
```
