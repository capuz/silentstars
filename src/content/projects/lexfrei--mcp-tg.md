---
repo: "lexfrei/mcp-tg"
name: "mcp-tg"
description: "MCP server for Telegram Client API (MTProto)"
readmeQualityOk: true
url: "https://github.com/lexfrei/mcp-tg"
language: "Go"
languages: ["Go"]
languagePcts: [100]
stars: 12
forks: 3
openIssues: 35
closedIssues: 18
watchers: 0
contributors: 6
recentReleases: 0
createdAt: "2026-04-02T18:39:50Z"
lastCommitAt: "2026-12-20T14:52:05Z"
lastReleaseAt: "2026-04-07T10:05:03Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 86
undervaluedScore: 51
maintainers: ["renovate[bot]", "lexfrei", "sanchpet"]
openGraphImageUrl: "https://opengraph.githubassets.com/957e38c01a384cbe6fd9cbb5b475e420e330c5b0a0a9c5a52c887e43c7ff7772/lexfrei/mcp-tg"
---

# mcp-tg

MCP server for Telegram Client API (MTProto). Provides 113 tools, 4 resources, 3 prompts, and argument completions for comprehensive Telegram account management.

Uses [gotd/td](https://github.com/gotd/td) for MTProto protocol — this is a **user account** client, not a bot.

📖 **Full documentation: [mcp-tg.lexfrei.dev](https://mcp-tg.lexfrei.dev)**

## Install

Homebrew (macOS, Linux) — also installs a `brew services` unit for the shared HTTP daemon:

```bash
brew install lexfrei/tap/mcp-tg
```

APT (Debian, Ubuntu) — also ships a systemd user unit for the shared HTTP daemon:

```bash
curl --fail --silent --show-error --location https://apt.lexfrei.dev/lexfrei.asc \
  | sudo gpg --dearmor --output /usr/share/keyrings/lexfrei.gpg

sudo tee /etc/apt/sources.list.d/lexfrei.sources >/dev/null <<'EOF'
Types: deb
URIs: https://apt.lexfrei.dev
Suites: stable
Components: main
Signed-By: /usr/share/keyrings/lexfrei.gpg
EOF

sudo apt update && sudo apt install mcp-tg
```

Container:

```bash
docker pull ghcr.io/lexfrei/mcp-tg:latest
```
