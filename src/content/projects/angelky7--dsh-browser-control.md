---
repo: "angelky7/dsh-browser-control"
name: "dsh-browser-control"
description: "Chrome browser extension + DeepSeek Harness plugin that lets AI Agents directly operate your real browser."
originalDescription: "Chrome 浏览器扩展 + DeepSeek Harness 插件，让 AI Agent 直接操控你的真实浏览器。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/angelky7/dsh-browser-control"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [81]
topics: ["browser-automation", "cdp", "chrome-extension", "deepseek-harness", "dsh-plugin", "websocket", "dsh-browser"]
stars: 89
forks: 13
openIssues: 0
closedIssues: 21
watchers: 0
contributors: 6
recentReleases: 10
createdAt: "2026-08-22T15:17:41Z"
lastCommitAt: "2027-01-02T10:45:19Z"
lastReleaseAt: "2027-01-02T10:45:06Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 39
maintainers: ["kwanch27", "angelky7", "BeiWay1145"]
openGraphImageUrl: "https://opengraph.githubassets.com/24b9a81a38f5bffa2a9c2f9376b75ffc162f52ee5a46a740ac81c50a5ddc07bf/angelky7/dsh-browser-control"
---

# DSH Browser Control

**Let AI work in your own browser: logged-in accounts, visible operations, and local files.**

## What this is

A dsh plugin plus a Chrome extension. The extension connects to dsh over local loopback (default `127.0.0.1:9777`), so the model can navigate, read pages, click, type, drag, upload, take screenshots, export PDF/MHTML, read and write cookies, and view performance metrics in **the browser you use every day**.

No headless instance is needed, no login state needs to be moved around, and no MCP is required. It drives the logged-in Chrome window on your screen.
