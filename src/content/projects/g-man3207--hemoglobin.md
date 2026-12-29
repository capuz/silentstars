---
repo: "G-man3207/Hemoglobin"
name: "Hemoglobin"
description: "A web browser built from scratch in Blood, native to both humans and AI agents. No Chromium, WebKit or Gecko. Linux first."
readmeQualityOk: true
url: "https://github.com/G-man3207/Hemoglobin"
homepage: "https://hemoglobin.io"
language: "Python"
languages: ["Python"]
languagePcts: [77]
topics: ["agent-native", "agentic-browser", "ai-agents", "blood", "blood-lang", "blood-language", "browser", "browser-automation", "browser-engine", "from-scratch"]
stars: 141
forks: 14
openIssues: 19
closedIssues: 22
watchers: 1
contributors: 3
recentReleases: 10
createdAt: "2026-12-24T13:26:08Z"
lastCommitAt: "2026-12-29T11:43:15Z"
lastReleaseAt: "2026-12-27T03:18:21Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 91
undervaluedScore: 33
maintainers: ["G-man3207"]
openGraphImageUrl: "https://opengraph.githubassets.com/d86b1c590a6007f5170d18b448b04aee944a21d62efbb4e0df34e3fa3aea4ed6/G-man3207/Hemoglobin"
---

**A browser that you can share with your agent**, written from scratch in [Blood](https://blood-lang.org). The command is `hemo`.

You are on a page, and something about it is wrong. Tell Claude Code or Codex to look at it. Usually the agent then starts a browser of its own, which isn't signed in and isn't where you are. Here it comes into the tab that you have open, once you said yes. It sees what you see and clicks along, while you watch and go on using the page.

Without a window the same program works for agents and scripts alone. It tests web apps, runs Playwright and Puppeteer suites, and reads websites. Pages come as short text, and each click or edit says what it changed.

Nothing in it comes from another browser. The HTML and CSS engines, layout, fonts, painting, JavaScript, WebAssembly, the video decoders, the network code and the window are our own, in one program of 38 MB. On Linux it needs glibc and libgcc, which every desktop has, and nothing else.

**It is young.** Many sites work, some don't, and nobody has audited its security. Don't do your banking in it yet.

## Install

    curl -fsSL https://raw.githubusercontent.com/G-man3207/Hemoglobin/main/install.sh | sh
