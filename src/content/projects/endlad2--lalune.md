---
repo: "Endlad2/LaLune"
name: "LaLune"
description: "La Lune is a cross-platform VPN client for bypassing whitelists and DPI blocks, created to give people freedom anytime and anywhere."
originalDescription: "La Lune - кроссплатформенный клиент VPN для обхода белых списков и блокировок DPI, созданный чтобы дать людям свободу в любое время и в любом месте"
descriptionLang: "ru"
readmeQualityOk: true
url: "https://github.com/Endlad2/LaLune"
homepage: "http://la-lune.site/"
language: "Rust"
languages: ["Rust", "Dart"]
languagePcts: [27, 26]
topics: ["anti-blocking", "anti-censorship", "anti-dpi", "csqtt", "desktop-app", "mobile-app", "tots", "vpn", "vpn-client", "wdtt"]
stars: 54
forks: 5
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-08-24T08:47:00Z"
lastCommitAt: "2026-12-05T12:21:48Z"
lastReleaseAt: "2026-09-04T14:02:33Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 96
undervaluedScore: 40
maintainers: ["Endlad2", "github-actions[bot]", "iowa-iowa"]
openGraphImageUrl: "https://opengraph.githubassets.com/aa316c1fe2bd8c768b175da62f33933dff1225e5acab6659f9fda9b7cdd22a61/Endlad2/LaLune"
discussionCount: 2
---

# LaLune

Cross-platform VPN client for the **CSQTT** & **ToTS** protocols. A single Flutter UI, platform backends in Rust / Kotlin / Swift, and support for desktop, mobile devices, and OpenWRT / KeeneticOS routers.

## What it is

LaLune is a blocking-bypass client based on the [CSQTT](https://github.com/Endlad2/csqtt-core) protocol. Traffic is disguised as VK Calls, TURN is used for NAT traversal, WRAP is used for encryption, and obfuscation hides the signature.

## Platforms

| Platform | Status | Stack | Core |
|---|---|---|---|
| Windows | ✅ | Flutter + Rust (axum) + Wintun + tray | `client-windows-x86_64.exe` |
| Linux | ✅ | Flutter + Rust (axum) + TUN | `client-linux-x86_64` |
| macOS | 🧪 | Flutter + Rust (axum) + utun + DMG installer | `client-macos-x86_64` |
| Android | ✅ | Flutter + Kotlin + VpnService | `libclient-android-*.so` |
| iOS 16.7+ | ✅ | Flutter + Swift + userspace SOCKS5 (incy) | `csqtt-core` (static lib) |
| OpenWRT | ✅ | Rust (axum) + `lalune0` + policy routing | built-in CSQTT / CSQTTR / CSQTT 2.1.9 |
| KeeneticOS | ✅ | Rust (axum) + Entware (OPKG) + `lalune0` | built-in CSQTT / CSQTTR / CSQTT 2.1.9 |
