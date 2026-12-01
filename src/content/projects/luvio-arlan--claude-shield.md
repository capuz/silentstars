---
repo: "luvio-arlan/claude-shield"
name: "claude-shield"
description: "Native macOS security suite for Claude Desktop & Claude Code (Rust + SwiftUI, <20MB RAM) · macOS native Claude anti-ban security suite with 30-second out-of-box deployment, sleep emergency stop, multi-source IP purity check, and one-click lossless restore"
originalDescription: "Native macOS security suite for Claude Desktop & Claude Code (Rust + SwiftUI, <20MB RAM) · macOS 原生 Claude 防封安全套件，30 秒开箱部署、休眠急停、多源 IP 纯净度体检、一键无损还原"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/luvio-arlan/claude-shield"
homepage: "https://github.com/luvio-arlan/claude-shield/releases/latest"
language: "Swift"
languages: ["Swift", "Rust"]
languagePcts: [51, 33]
topics: ["claude", "claude-code", "macos", "proxy", "security", "swiftui", "anthropic", "apple-silicon", "claude-desktop", "menubar-app"]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-11-26T02:54:11Z"
lastCommitAt: "2026-12-01T09:02:40Z"
lastReleaseAt: "2026-11-28T04:58:14Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 58
maintainers: ["luvio-arlan"]
openGraphImageUrl: "https://opengraph.githubassets.com/888997b702edbd4ab0a44574269f70e6f40be595ff6b8cbf3b7a55226e52a477/luvio-arlan/claude-shield"
---

Rust native core · Aegis dedicated browser · Space cleaning · Multi-account identity spaces · Kernel-level pf leak prevention · Menu bar radar and Studio console

---

## Interface Preview

---

## Why Claude Shield?

When using **Claude Desktop**, **Claude Code CLI**, and the **Claude web app**, network risks usually come from easily overlooked system details:

- **Bare connections on sleep/wake:** When the Mac wakes, the physical network interface is restored before the TUN, so background processes instantly reconnect using the real IP.
- **Timezone and language conflicts:** The exit is overseas, but the process timezone is `Asia/Shanghai` and the language is Chinese, and telemetry keeps reporting.
- **Accidentally clicking the original icon:** After the desktop app auto-updates, the original `Claude.app` is regenerated in `/Applications`. Clicking it bypasses proxy parameters.
- **Bypass leaks:** IPv6, QUIC/UDP, WebRTC, or plaintext DNS connect directly, bypassing the proxy.
- **Multi-account cross-contamination and node degradation:** Shared Cookie/data directories, or the exit's risk-control score rising without you noticing.
