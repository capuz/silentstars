---
repo: "G-man3207/Hemoglobin"
name: "Hemoglobin"
description: "A web browser built from scratch in Blood, native to both humans and AI agents. No Chromium, WebKit or Gecko. Linux first."
readmeQualityOk: true
url: "https://github.com/G-man3207/Hemoglobin"
homepage: "https://hemoglobin.io"
language: "Python"
languages: ["Python"]
languagePcts: [97]
topics: ["agent-native", "agentic-browser", "ai-agents", "blood", "blood-lang", "blood-language", "browser", "browser-automation", "browser-engine", "from-scratch"]
stars: 33
forks: 2
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2026-12-24T13:26:08Z"
lastCommitAt: "2026-12-26T10:17:03Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 37
maintainers: ["G-man3207"]
openGraphImageUrl: "https://opengraph.githubassets.com/e4798fddd70a6455597bc32ec2fe7458f6d888765fb2a0e6f73def624fd4d9f5/G-man3207/Hemoglobin"
---

A web browser written from scratch in [Blood](https://blood-lang.org), for Linux. The command is `hemo`.

Nothing in it comes from another browser: the HTML and CSS engines, layout, fonts, painting, JavaScript, WebAssembly, the video decoders, the network code and the window are our own. It builds to one program of about 23 MB that needs nothing but the C library.

It is made for people and for agents. People get a small, quiet window. Agents get any page as short text, and act on it with commands that say what they changed.

**It is young.** Many sites work, some don't, and nobody has audited its security. Don't do your banking in it yet.

## Build

Needs [Blood](https://blood-lang.org) 0.0.23; `workspace.blood` picks the version.

    blood pkg fetch
    blood build hemo.main --lto thin -o ./hemo

`tools/appimage.py` makes an AppImage of 12 MB instead, which also runs on older systems: any with glibc 2.34, such as Ubuntu 22.04. Both need a processor with AVX2.

GNOME knows an app and its icon only by a desktop file. With `hemo` in the `PATH`:
