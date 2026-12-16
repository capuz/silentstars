---
repo: "bashrusakh/DeskForge"
name: "DeskForge"
description: "Self-hosted remote desktop server + admin UI + branded client builder"
readmeQualityOk: true
url: "https://github.com/bashrusakh/DeskForge"
homepage: "https://github.com/bashrusakh/DeskForge"
language: "Go"
languages: ["Go"]
languagePcts: [56]
topics: ["remote-access", "remote-control", "rustdesk-server", "android", "anydesk", "linux", "teamviewer", "vnc", "windows", "remote-desktop"]
stars: 7
forks: 1
openIssues: 5
closedIssues: 23
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-06-13T11:11:18Z"
lastCommitAt: "2026-12-16T02:14:58Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 96
undervaluedScore: 57
maintainers: ["bashrusakh", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/df705456705027340d8e8b1de7233151519d60fa9fc6eab466af2de47b4ea86f/bashrusakh/DeskForge"
---

# DeskForge

**Self-hosted, RustDesk-compatible server in a single Docker image**

ID/relay servers · REST API · web admin panel · custom client builder

DeskForge runs the RustDesk backend on your own server with a browser admin panel.
It can also build branded Windows and Linux clients through GitHub Actions in your RustDesk fork.

## Features

- Users, groups, tags, personal/shared address books, guest sharing, and audit log
- JWT, OAuth (GitHub, Google, OIDC), LDAP, [account-wide TOTP 2FA](https://github.com/bashrusakh/DeskForge/blob/HEAD/docs/DEPLOYMENT.md#two-factor-authentication), captcha, and brute-force protection
- English, Russian, and Chinese admin UI with light/dark themes
- Custom Windows x64 and Linux x64 client builder (Android is not enabled)

Not implemented compared with RustDesk Pro: RBAC, session recording, device policy,
remote scripts, HA, and backup/restore.

| Dashboard | Custom Client Builder |
|---|---|
|  |  |
