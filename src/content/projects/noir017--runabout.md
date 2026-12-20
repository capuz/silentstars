---
repo: "noir017/runabout"
name: "runabout"
description: "Connect your device to anywhere through MCP."
originalDescription: "将你的设备通过mcp接入任意处"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/noir017/runabout"
language: "Go"
languages: ["Go"]
languagePcts: [98]
stars: 8
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-10-30T16:14:59Z"
lastCommitAt: "2026-12-20T09:34:24Z"
lastReleaseAt: "2026-12-19T11:04:17Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 54
maintainers: ["noir017"]
openGraphImageUrl: "https://opengraph.githubassets.com/a29ead2cb75e0dbf3672ac61c68cf0797882f5c6284f6df9decb0f04a8b73738/noir017/runabout"
---

# runabout

> A small, self-hosted MCP gateway for giving agents controlled access to a Linux machine.

[English](https://github.com/noir017/runabout/blob/HEAD/README.md) · [中文](https://github.com/noir017/runabout/blob/HEAD/README.zh.md)

runabout turns a Linux server into a **remote MCP endpoint** that agents such as ChatGPT and Claude Code can use over HTTPS. It combines Streamable HTTP, OAuth 2.1, a small tool surface, command policy, path guards, confirmation tokens, and an audit log in one self-hosted binary.

The goal is deliberately simple: **let an agent operate a server without turning the entire server into an uncontrolled shell.**

```text
ChatGPT / Claude Code / other MCP client
                    │
                    │ HTTPS + OAuth 2.1
                    ▼
          reverse proxy / tunnel
                    │
                    ▼
                 runabout
          ┌─────────┼─────────┐
          │ policy  │  audit  │
          └─────────┼─────────┘
                    │
                    ▼
                Linux host
```
