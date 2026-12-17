---
repo: "Denszh/ai-net-guard"
name: "ai-net-guard"
description: "The macOS & Windows kill switch that stops AI apps from leaking direct traffic. Watches the real exit of Claude, Antigravity, Cursor and ChatGPT, freezes leaks the instant your proxy drops, and auto-resumes when it returns. Zero dependencies, no system extension."
readmeQualityOk: true
url: "https://github.com/Denszh/ai-net-guard"
homepage: "https://denszh.github.io/ai-net-guard/"
language: "Swift"
languages: ["Swift", "Go"]
languagePcts: [65, 24]
topics: ["claude", "kill-switch", "macos", "network-monitor", "proxy", "swiftui", "mcp", "menubar-app", "shadowrocket", "webrtc-leak"]
stars: 47
forks: 5
openIssues: 0
closedIssues: 9
watchers: 1
contributors: 3
recentReleases: 10
createdAt: "2026-11-30T08:45:44Z"
lastCommitAt: "2026-12-17T11:25:24Z"
lastReleaseAt: "2026-12-02T08:52:53Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 46
maintainers: ["Denszh"]
openGraphImageUrl: "https://opengraph.githubassets.com/3c5b2d723f7c93e238aa54652fb93cdd63763812d6186d80d76347c6c04bda0c/Denszh/ai-net-guard"
---

**The macOS & Windows kill switch that stops AI apps from leaking direct traffic**

AI NetGuard is a native **macOS & Windows** network guard that watches the real egress of your AI apps and blocks accidental direct connections or IP drift before your accounts get flagged. Zero third-party dependencies, no kernel or system extensions, ready in seconds.

- **macOS**: Native SwiftUI + AppKit menu bar app with Liquid Glass UI, Developer ID signed and Apple notarized (direct open, auto panel pop-up, single-instance guard). Interface follows the system language automatically (English / 简体中文).
- **Windows 10/11**: Native Go + WebView2 desktop app (`AI-NetGuard.exe`) with System Tray, NSIS Setup Installer, portable x64/ARM64 builds, and full process/tunnel protection. Interface follows the system language automatically (English / 简体中文).
