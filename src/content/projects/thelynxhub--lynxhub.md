---
repo: "TheLynxHub/LynxHub"
name: "LynxHub"
description: "Cross-platform, extensible terminal/browser for AI management"
readmeQualityOk: true
url: "https://github.com/TheLynxHub/LynxHub"
homepage: "https://LynxHub.app"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
topics: ["ai", "ai-management", "electronjs", "react", "typescript", "artificial-intelligence", "all-in-one", "lynx"]
stars: 428
forks: 16
openIssues: 1
closedIssues: 22
watchers: 8
contributors: 2
recentReleases: 0
createdAt: "2023-10-08T14:45:39Z"
lastCommitAt: "2026-12-13T18:17:43Z"
lastReleaseAt: "2024-10-01T14:10:35Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 87
undervaluedScore: 38
maintainers: ["KindaBrazy"]
openGraphImageUrl: "https://opengraph.githubassets.com/17c632b4ed7e87526b0f056c0522044285f32ce7af1832401624b2c5a15f35cc/TheLynxHub/LynxHub"
fundingLinks: ["PATREON:https://patreon.com/LynxHub", "CUSTOM:patreon.com/LynxHub/Shop"]
discussionCount: 5
---

# LynxHub

**Cross-platform desktop workspace for local AI tools, built with an integrated terminal, embedded browser, and plugin runtime.**

Running local AI tools usually means juggling separate terminal windows, browser tabs, Git repositories, virtual environments, and startup scripts. LynxHub brings them into one tabbed desktop application where each tool keeps its own install directory, launch arguments, PTY shell, and Chromium WebUI view.

**Jump to:** [Terminal](#terminal) · [Browser & QuickWeb](#browser-and-quickweb) · [AI Tools & Launch Control](#ai-tools-and-launch-control) · [Extensions & Modules](#extensions-and-modules) · [Workspace, Localization & Performance](#workspace-localization-and-performance) · [Installation](#installation) · [Development](#development-and-architecture)

---

## Terminal

LynxHub runs `node-pty` and `xterm.js` with shell integration across PowerShell, Zsh, and Bash. Long model downloads, dependency builds, and server logs stay navigable in the same tab as the WebUI they serve.
