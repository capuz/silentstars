---
repo: "psmux/DeskVNC"
name: "DeskVNC"
description: "Native VNC, RDP and SSH client for Windows, macOS and Linux. Pure-Rust protocol cores, Tauri 2. One host library for all three, plus an MCP control plane so an AI agent can drive remote desktops with human takeover."
readmeQualityOk: true
url: "https://github.com/psmux/DeskVNC"
homepage: "https://deskvnc.ripeflow.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [81]
topics: ["cross-platform", "remote-desktop", "rfb", "rust", "tauri", "vnc", "vnc-client", "vnc-viewer", "ai-agents", "computer-use"]
stars: 155
forks: 25
openIssues: 7
closedIssues: 23
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-07-30T13:45:44Z"
lastCommitAt: "2026-12-05T12:28:02Z"
lastReleaseAt: "2026-08-07T07:10:05Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 95
undervaluedScore: 31
maintainers: ["psmux"]
openGraphImageUrl: "https://opengraph.githubassets.com/622b91e5c78e68299910cb60bf3fdf86e4c338ab0aff39419ec6a99ee4a943f2/psmux/DeskVNC"
fundingLinks: ["GITHUB:https://github.com/psmux"]
---

# DeskVNC

One window for every machine you look after, whether it speaks **VNC**, **RDP**
or **SSH**. Native, written in Rust on Tauri 2, and it runs on Windows, macOS
and Linux.

It also has something no other remote desktop client has yet: an optional
control plane that lets an **AI agent drive those same machines**, with nothing
installed on the far end, and a person able to take the wheel back mid task.

reference only: the machines in them are invented, and the desktops being viewed
are credited in [docs/images/CREDITS.md](https://github.com/psmux/DeskVNC/blob/HEAD/docs/images/CREDITS.md).</sub>

## Why this exists

Anyone who looks after more than a handful of machines ends up with a drawer
full of tools. One client for Windows boxes, another for the Linux server in the
cupboard, a terminal for everything else, and a text file of addresses nobody
trusts. The connection managers that fix this are mostly paid, and several of
them run on a .NET runtime that security teams are busy removing.
