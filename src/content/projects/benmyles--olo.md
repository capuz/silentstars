---
repo: "benmyles/olo"
name: "olo"
description: "Olo is a desktop for Linux in the spirit of BeOS. It's written in Rust, runs on Wayland, and every part of it, from the window server to the apps, is native and built on one shared kit."
readmeQualityOk: true
url: "https://github.com/benmyles/olo"
homepage: "https://olo-desktop.com/"
language: "Rust"
languages: ["Rust"]
languagePcts: [92]
topics: ["ai-agents", "beos", "coding-agents", "desktop-environment", "fedora", "gui-toolkit", "haiku", "linux", "rust", "smithay"]
stars: 257
forks: 23
openIssues: 3
closedIssues: 2
watchers: 1
contributors: 10
recentReleases: 3
createdAt: "2026-10-26T18:39:44Z"
lastCommitAt: "2026-12-12T18:09:37Z"
lastReleaseAt: "2026-12-12T10:45:08Z"
status: "newborn"
tags: ["solo_builder"]
healthScore: 81
undervaluedScore: 29
maintainers: ["benmyles", "florisvlasveld"]
openGraphImageUrl: "https://opengraph.githubassets.com/70ab39388c6971add97628c7c2dcbffeb93e8655b02f0f40348c5a36f45d39cc/benmyles/olo"
---

Olo is a Wayland window server and 25 native apps written in Rust on one shared kit. It builds on BeOS’s core windowing layout (yellow window tabs, Deskbar, spatial folders in Tracker, and a menu bar inside every window) and adds built-in tools for coding agents, remote servers, and pooled API quotas through **Olo Agent Armada**, **Agent Screens**, and **Token Pool**. Apps skip drawing when nothing on screen has changed, and upgrades normally happen in place while your windows stay open.

The full manual is the [User’s Guide to Olo](https://olo-desktop.com/assets/manual.html) on [olo&#8209;desktop.com](https://olo-desktop.com), also here as Markdown for agents ([website/assets/manual.md](https://github.com/benmyles/olo/blob/HEAD/website/assets/manual.md)).

## Install

Olo installs beside Fedora’s GNOME without changing it.

### What You Need

- **Fedora Workstation 44 or newer,** on `x86_64`
- **9&nbsp;GiB free** in your home folder (about 9.7&nbsp;GB)
- **A graphics card that draws in 3D** (in a virtual machine, a virtual GPU with 3D: Olo doesn’t fall back to drawing in software as GNOME does)
- **Your own account:** run the Installer as yourself, not as `root`
