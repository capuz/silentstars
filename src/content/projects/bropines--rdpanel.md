---
repo: "bropines/rdpanel"
name: "rdpanel"
description: "RD Panel: self-hosted API server + admin panel for RustDesk (Go + React). Drop-in replacement for lejianwen/rustdesk-api: OIDC, passkeys, 2FA, address books, live device presence, hbbs/hbbr control. One container with hbbs/hbbr."
readmeQualityOk: true
url: "https://github.com/bropines/rdpanel"
homepage: "https://github.com/bropines/rdpanel/pkgs/container/rdpanel"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [68, 31]
topics: ["admin-panel", "docker", "go", "hbbs", "helm", "oidc", "react", "remote-desktop", "rustdesk", "rustdesk-api"]
stars: 19
forks: 8
openIssues: 0
closedIssues: 3
watchers: 1
contributors: 4
recentReleases: 10
createdAt: "2026-10-15T18:30:09Z"
lastCommitAt: "2026-12-11T19:55:35Z"
lastReleaseAt: "2026-10-18T14:07:19Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 97
undervaluedScore: 60
maintainers: ["bropines", "Musiker15", "denystoneone1"]
openGraphImageUrl: "https://opengraph.githubassets.com/b7a140c02f88b2fe1565c18bc1f48df2d8704f77209d4d28b75fcb6493255949/bropines/rdpanel"
---

# RD Panel

**RD Panel — API server and admin panel for RustDesk.** Self-hosted, compatible with
official RustDesk clients, shipped as one container together with hbbs/hbbr.
Formerly `rustdesk-panel`.

> Not affiliated with or endorsed by RustDesk / Purslane Ltd. "RustDesk" is used only to
> describe compatibility.

A Go backend + React UI for [RustDesk](https://rustdesk.com), and a drop-in replacement for
[lejianwen/rustdesk-api](https://github.com/lejianwen/rustdesk-api) and the
`lejianwen/rustdesk-server-s6` image:

- official RustDesk clients (1.3–1.5) keep working against the same API URL;
- users, tokens, devices and address books migrate with one command, without re-login.

## Contents

- [Features](#features) · [Screenshots](#screenshots) · [Quick start](#quick-start-docker)
- [Documentation](#documentation) · [AI agents (MCP)](#ai-agents-mcp) · [Building from source](#building-from-source) ·
  [Commands](#commands) · [HTTP surface](#http-surface) · [Development](#development)
- [Links](#links) · [License](#license)
