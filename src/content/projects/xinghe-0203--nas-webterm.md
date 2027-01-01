---
repo: "Xinghe-0203/nas-webterm"
name: "nas-webterm"
description: "A browser-style multi-tab web terminal for fnOS. Rust backend (tokio + axum + PTY) + TypeScript/xterm.js frontend, with one independent root pseudo-terminal per tab. Supports reconnect after disconnect and full-screen TUI screen restoration."
originalDescription: "飞牛 fnOS 的浏览器式多标签 Web 终端。Rust 后端（tokio + axum + PTY）+ TypeScript/xterm.js 前端，每个标签页一个独立 root 伪终端，支持断线重连与全屏 TUI 画面还原。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Xinghe-0203/nas-webterm"
language: "Rust"
languages: ["Rust", "JavaScript", "TypeScript"]
languagePcts: [35, 22, 21]
stars: 16
forks: 2
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-27T05:04:17Z"
lastCommitAt: "2027-01-01T11:39:01Z"
lastReleaseAt: "2026-12-31T21:27:04Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 97
undervaluedScore: 55
maintainers: ["Xinghe-0203"]
openGraphImageUrl: "https://opengraph.githubassets.com/9e429d51a1ac6d0fa0b97abfd543a20f98b6ae23639296d12803354514cf73f9/Xinghe-0203/nas-webterm"
---

# Nas终端 · fnOS

Open Bash inside the fnOS desktop: one tab to check disk usage, another to follow logs, and after refreshing the web page you can reconnect to the original shell. No SSH client needs to be installed on your device, and the terminal does not need its own TCP port opened.

**If you only want to type commands, install the standard edition. If you want a model to help read output and suggest next steps, install the AI edition.** The AI edition does not send code from the chat box directly into the terminal: you see the command first, and it runs only after you confirm.

[Download published FPK](https://github.com/Xinghe-0203/nas-webterm/releases/latest) · [User guide](https://github.com/Xinghe-0203/nas-webterm/blob/HEAD/docs/使用教程.md) · [Report an issue](https://github.com/Xinghe-0203/nas-webterm/issues)

*Screenshot of an actual run: a terminal and AI panel in a Linux browser. On the left is read-only command output from a real Bash; on the right are replies from a locally simulated model. This has not been verified on a real fnOS device or with a real model API. Click to enlarge.*
