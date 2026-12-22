---
repo: "NordTempo/tempoDock"
name: "tempoDock"
description: "Self-hosted deploy platform: push code or images, get running services with domains, databases, logs and previews. One Go binary on your own servers."
readmeQualityOk: true
url: "https://github.com/NordTempo/tempoDock"
homepage: "https://dock.nordtempo.com"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [75, 22]
topics: ["caddy", "deployment", "devops", "docker", "golang", "paas", "self-hosted", "ai-agents", "homelab", "mcp"]
stars: 10
forks: 0
openIssues: 7
closedIssues: 4
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-21T17:44:59Z"
lastCommitAt: "2026-12-22T19:54:20Z"
lastReleaseAt: "2026-10-24T14:39:14Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 87
undervaluedScore: 52
maintainers: ["sailedev", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1428730451/629f369e-0bfc-4c60-84d9-eda6b82a0441"
---

One binary, <code>dock</code>, is the CLI, the web UI and the server.
  Built for you and your teams, and safe to hand to agents.

https://github.com/user-attachments/assets/6789500a-ee50-4c25-8240-ed41a4ce6423

## Install

On Debian 12 or 13, or Ubuntu 22.04 or 24.04. Installs Docker if it's
missing.

```sh
curl -fsSL https://dock.nordtempo.com/install.sh | sudo bash
```

It ends with the console's address, your login, and the line that
installs the CLI on your laptop (macOS, Linux, WSL) and signs it in:

```sh
curl -fsSL https://dock.nordtempo.com/cli.sh | sh -s -- https://dock.example.com
```

Both scripts check the release's signed checksums before they run
anything. Homebrew, more servers and other options: the
[install guide](https://dock.nordtempo.com/docs/install).

## Deploy

```sh
cd ~/code/shop
dock project create shop
# build, health check, then traffic
dock deploy -p shop -e production -s web
# TLS once DNS points at the server
dock domain add shop.example.com -p shop -e production -s web
```
