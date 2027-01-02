---
repo: "pawanpaudel93/agentpc"
name: "agentpc"
description: "Instant, resettable Windows, Ubuntu and Arch Linux ARM desktop VMs for AI agents on Apple Silicon Macs, over MCP. Runs x64 Windows apps and x86 Linux programs too."
readmeQualityOk: true
url: "https://github.com/pawanpaudel93/agentpc"
homepage: "https://agentpc.pawanpaudel.com.np"
language: "Rust"
languages: ["Rust"]
languagePcts: [80]
topics: ["ai-agents", "apple-silicon", "claude-code", "codex", "computer-use", "macos", "mcp", "mcp-server", "qemu", "rust"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-09-26T06:55:24Z"
lastCommitAt: "2027-01-02T10:42:00Z"
lastReleaseAt: "2027-01-01T10:13:41Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 86
undervaluedScore: 57
maintainers: ["pawanpaudel93"]
openGraphImageUrl: "https://opengraph.githubassets.com/2ce33b1e82ec42c6ef4aa887e2073666798d518fbe98cb4d772e282055863e66/pawanpaudel93/agentpc"
---

# agentpc

**Instant, resettable Windows, Ubuntu and Arch Linux desktops for AI agents on your Mac or Linux computer, and macOS ones on a Mac.**

Website: <https://agentpc.pawanpaudel.com.np>

agentpc gives AI agents (Claude Code, Claude Desktop, Codex, Cursor, Gemini CLI, VS Code, or
any MCP client) real desktop computers to work in: create a VM in seconds, let the agent click,
type, take screenshots and run commands, then reset it to a clean state. It is a single Rust
binary that runs VMs with QEMU on Apple's hypervisor or Linux's KVM (on a Mac, macOS guests in Apple's Virtualization framework) and serves them to agents over MCP.
It also works [on cloud machines without KVM](#cloud-machines-without-kvm).

## Contents

- [Features](#features)
- [Requirements](#requirements)
- [Installation](#installation)
- [Quick start](#quick-start)
- [Using it with AI agents](#using-it-with-ai-agents)
- [CLI reference](#cli-reference)
- [Images](#images)
- [Configuration](#configuration)
- [How it works](#how-it-works)
- [Troubleshooting & guest tips](#troubleshooting--guest-tips)
- [Uninstalling](#uninstalling)
- [Security](#security)
- [Development](#development)
- [License](#license)
