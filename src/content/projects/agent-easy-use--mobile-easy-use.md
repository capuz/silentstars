---
repo: "agent-easy-use/mobile-easy-use"
name: "mobile-easy-use"
description: "Runtime access for AI coding agents to observe and control Android and iOS apps."
readmeQualityOk: true
url: "https://github.com/agent-easy-use/mobile-easy-use"
homepage: "https://agent-easy-use.github.io/mobile-easy-use/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [65]
topics: ["agent-skills", "ai-agents", "android", "debugging", "developer-tools", "frida", "ios", "mcp", "mcp-server", "mobile-development"]
stars: 10
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 3
createdAt: "2026-09-06T09:13:04Z"
lastCommitAt: "2026-12-16T09:11:41Z"
lastReleaseAt: "2026-12-15T12:09:45Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 54
maintainers: ["ykforerlang"]
openGraphImageUrl: "https://opengraph.githubassets.com/758f8772bf04e651e0c2e1eac931a3ad34caf4e0186f2ae89a47fd8d986f3a37/agent-easy-use/mobile-easy-use"
---

# Mobile Easy Use

**English** · [简体中文](https://github.com/agent-easy-use/mobile-easy-use/blob/HEAD/docs/README.zh.md) · [Documentation (中文)](https://agent-easy-use.github.io/mobile-easy-use/)

Mobile Easy Use (MEU) is a debugging and testing tool for Android and iOS. You can operate a debug build from your terminal, see which methods ran, and inspect the data they received. An agent can work with the same running app through MCP.

Suppose you tap **Refresh** and the list stays empty. With `inspect`, you can watch the refresh callback. Tap the button with `drive` and check what the callback received and what appeared on screen. To try the empty state deliberately, use `override` to make the data source return an empty list, then remove the override when you’re done. Once you know what the screen should show, you can save that interaction as a regression test.

https://github.com/user-attachments/assets/e956fdbf-da6a-4608-a877-11a107f70760
