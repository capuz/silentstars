---
repo: "cyrus-xc/better-ego-browser"
name: "better-ego-browser"
description: "DeepSeek Harness browser plugin for the official ego lite app on macOS and Windows: authenticated loopback HTTP, task spaces, page reading, clicks, form input and screenshots."
originalDescription: "DeepSeek Harness browser plugin for the official ego lite app on macOS and Windows: authenticated loopback HTTP, task spaces, page reading, clicks, form input and screenshots."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/cyrus-xc/better-ego-browser"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [91]
topics: ["deepseek-harness", "dsh-plugin", "ego-browser"]
stars: 6
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-11-07T23:53:00Z"
lastCommitAt: "2026-12-29T17:55:43Z"
lastReleaseAt: "2026-12-19T22:05:21Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 65
undervaluedScore: 26
maintainers: ["cyrus-xc"]
openGraphImageUrl: "https://opengraph.githubassets.com/efce49064515af4c24744f5da82af7f67ba1c6841c23bb83a7f4add4a7e3b049/cyrus-xc/better-ego-browser"
---

# The DSH plugin that most faithfully reproduces the official ego-lite experience (Windows & MAC)

**Simplified Chinese** | [English](https://github.com/cyrus-xc/better-ego-browser/blob/HEAD/README.en.md)

## Use the official browser you're already logged into, directly

- 🔐 **No need to re-import your login state.** Keep using the existing profile and website logins in the official ego lite. Switching to DSH doesn't require moving cookies over again.
- 🪟 **It's the official app installed on your machine.** The user space and DSH task spaces appear in the familiar ego lite window, with no need to launch a separate `ego-linux` instance.
- ✅ **Browser operations don't require privilege escalation.** DSH calls the browser through authenticated local loopback HTTP, so it doesn't need to switch the shell to full-access mode for every round of operations.
- ⚡ **Keeps the lightning-fast browsing and operation experience of ego-browser.** Navigation, semantic snapshots, clicks, form filling, and screenshots are all handled by the official ego-browser. Like the native integrations in Codex and Claude Code, you can start just by describing your goal.
