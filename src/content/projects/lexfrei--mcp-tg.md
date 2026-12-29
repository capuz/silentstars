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
forks: 7
openIssues: 9
closedIssues: 130
watchers: 0
contributors: 7
recentReleases: 0
createdAt: "2026-04-02T18:39:50Z"
lastCommitAt: "2026-12-28T23:15:47Z"
lastReleaseAt: "2026-04-07T10:05:03Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 99
undervaluedScore: 65
maintainers: ["lexfrei", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/4f10cea031d78a4fd0f40d4ccaab6f8ee7aba75412770814801049283d961b71/lexfrei/mcp-tg"
---

# mcp-tg

MCP server for Telegram Client API (MTProto). Provides 128 tools, 4 resources, 3 prompts, and argument completions for comprehensive Telegram account management.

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
