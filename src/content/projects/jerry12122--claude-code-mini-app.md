---
repo: "jerry12122/Claude-Code-Mini-App"
name: "Claude-Code-Mini-App"
description: "Self-hosted multi-agent console for Claude Code, Cursor Agent, Codex, Kiro and Antigravity — run and supervise coding agents from a desktop window, any browser, or a Telegram Mini App. One Go binary."
readmeQualityOk: true
url: "https://github.com/jerry12122/Claude-Code-Mini-App"
language: "Go"
languages: ["Go", "JavaScript"]
languagePcts: [60, 25]
topics: ["ai-agents", "claude-code", "codex", "cursor", "golang", "kiro", "mcp", "multi-agent", "remote-control", "self-hosted"]
stars: 10
forks: 2
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-04-15T14:29:33Z"
lastCommitAt: "2026-12-27T15:40:47Z"
lastReleaseAt: "2026-10-20T06:06:09Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 69
maintainers: ["jerry12122", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/63c25112482eecf0a6b7aa5d886c3ffa36e18a961dcf03c24153273777d8ad59/jerry12122/Claude-Code-Mini-App"
---

# MiniApp

> A self-hosted **multi-agent console** for Claude Code, Cursor Agent, Codex, Kiro ACP and Antigravity. Run and supervise all your coding agents in one place — from a desktop window, any browser, or a Telegram Mini App on your phone. **One Go binary**, no separate frontend build.

[繁體中文](https://github.com/jerry12122/Claude-Code-Mini-App/blob/HEAD/README.zh-TW.md)

Your agents keep running on the machine where your code lives; this app is the console in front of them. Each conversation is a **session** bound to a `work_dir`, an agent, and a permission mode, so you can juggle several agents across several projects, see which ones are working or waiting for approval, and step in from wherever you are.

| Way in | For | Auth |
|---|---|---|
| 🖥️ **Desktop window** (Windows) | Daily use at your PC — session tabs and split view, tray icon, Ctrl+P switcher | same web password as the browser |
| 🌐 **Browser** | Any device on your LAN, or remote through a reverse proxy / tunnel | web password (restricted to `web.allowed_cidrs`) |
| 📱 **Telegram Mini App** | Away from your desk — phone push on errors, approvals on the go | Telegram `initData` + allowlist |
