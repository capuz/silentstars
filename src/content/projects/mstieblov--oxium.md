---
repo: "mstieblov/oxium"
name: "oxium"
description: "Open-source, Rust-powered mobile automation engine for Native (Android/iOS), React Native, Wear OS, Android TV"
readmeQualityOk: true
url: "https://github.com/mstieblov/oxium"
homepage: "https://oxium.net"
language: "Rust"
languages: ["Rust"]
languagePcts: [59]
topics: ["android", "ios", "mobile-automation", "pytest", "react-native", "rust", "open-source", "testing", "netmock", "python"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-10T21:45:47Z"
lastCommitAt: "2026-12-27T15:39:15Z"
lastReleaseAt: "2026-12-22T21:30:12Z"
status: "thriving"
tags: ["solo_builder", "funded", "release_machine"]
healthScore: 90
undervaluedScore: 54
maintainers: ["mstieblov"]
openGraphImageUrl: "https://opengraph.githubassets.com/bb59c96e37c44fd5cb8f38b9615736c0626ad9d43850d5085c33665ddc0724b8/mstieblov/oxium"
fundingLinks: ["CUSTOM:https://www.patreon.com/cw/oxium"]
discussionCount: 0
---

Mobile UI & network automation engine written in Rust.<br />
Android & iOS · Native & React Native · Python, TypeScript, Java & Kotlin.

[Install](#install) · [Example](#example) · [Comparison](#comparison) · [Benchmarks](#benchmarks) · [CLI](#cli) · [Docs](https://github.com/mstieblov/oxium/blob/HEAD/docs/overview.md) · [Changelog](https://github.com/mstieblov/oxium/blob/HEAD/CHANGELOG.md)

---

### Why Oxium

### Architecture

```mermaid
flowchart LR
    Specs["pytest / Vitest Specs"] -->|"PyO3 / napi-rs"| Core["Oxium Rust Core (Tokio)"]
    MCP["AI Agent (oxium mcp)"] -->|"stdio"| Core
    Core <-->|"16B Header + 48B FlatUiNode"| Android["Android Daemon (UID 2000)"]
    Core <-->|"16B Header + 48B FlatUiNode"| iOS["iOS XCTest Daemon"]
    App["Mobile App (Native / RN)"] <-->|"HTTPS / WS"| NetMock["Embedded NetMock Proxy"]
    NetMock <--> Core
    Core -->|"on failure"| Reports["HTML · Perfetto · HAR · JUnit"]
```
