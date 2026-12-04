---
repo: "henrykbrzoska/bebok"
name: "bebok"
description: "Desktop GUI Headless Local-first AI coding agent-IDE in Rust (axum, tokio, rmcp, portable-pty) behind HTTP + SSE, with an Angular 20 zoneless client, Tauri 2 desktop shell(and mobile in near future). OpenAI/Anthropic/Z.ai/Ollama + more, MCP bridge, permission engine, PTY terminal."
readmeQualityOk: true
url: "https://github.com/henrykbrzoska/bebok"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [52, 41]
topics: ["ai", "ai-agent", "ai-agents", "ai-coding", "ai-tools", "angular", "api-client", "api-integration", "claude-code", "cline"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 4
recentReleases: 10
createdAt: "2026-09-09T09:45:15Z"
lastCommitAt: "2026-12-04T20:23:35Z"
lastReleaseAt: "2026-09-14T12:29:50Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 62
maintainers: ["henrykbrzoska"]
openGraphImageUrl: "https://opengraph.githubassets.com/b17a7edaaf27ed04db6ec6fd3f1190d9c2e36eb684639f35cd6f34eea9df14c6/henrykbrzoska/bebok"
---

# Bebok 1.14.0

Bebok is a local-first AI coding agent. A headless Rust engine (axum + tokio,
HTTP + SSE + WebSocket) owns sessions, tools, permissions, sub-agents and
configuration; a thin Angular client renders it. The client runs as a desktop
app (Tauri 2, engine bundled as a sidecar) or in the browser against an engine
you start yourself. Everything runs on your machine; the only network traffic
is to the LLM providers you configure.

Roadmap: Android app (chat + remote follow) in progress — Capacitor shell +
`EngineLauncher` plugin exist in `client/android/` but no binaries are bundled
yet and nothing is released.
