---
repo: "pvtarget-glitch/tg-ws-proxy-android"
name: "tg-ws-proxy-android"
description: "Unofficial build of the Android version of tg-ws-proxy with a CF fix after the 16.11.2026 block — a local MTProto proxy server that proxies through CF or directly, for partial workarounds of Telegram loading problems"
originalDescription: "Неофициальная сборка Android-версии tg-ws-proxy с исправлением CF после блокировки 16.11.2026 — локальный прокси-сервер MTProto с проксированием через CF или без для частичного обхода проблем загрузки Telegram"
descriptionLang: "ru"
readmeQualityOk: true
url: "https://github.com/pvtarget-glitch/tg-ws-proxy-android"
language: "Rust"
languages: ["Rust", "Kotlin"]
languagePcts: [53, 38]
stars: 8
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 19
recentReleases: 10
createdAt: "2026-11-18T08:19:17Z"
lastCommitAt: "2026-12-04T20:23:41Z"
lastReleaseAt: "2026-11-20T17:55:36Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 44
maintainers: ["pvtarget-glitch"]
openGraphImageUrl: "https://opengraph.githubassets.com/f0b6106bcaff0716b36edafe105431c7bb4b2f32dad17656494ab9c12b8925c0/pvtarget-glitch/tg-ws-proxy-android"
---

# TG WS Proxy Android

**Unofficial fork of TG WS Proxy Android** — a local MTProto proxy for Telegram on Android, with a native Rust engine and a Kotlin / Jetpack Compose (Material 3) interface. The main goal of this version is stable connection and diagnostics across different networks, including Wi-Fi and mobile.

## Features of v1.2.8.0

- Local MTProto proxy for Telegram, without root and VpnService.
- Regular WebSocket through the public CF pool of 20 domains or a configured personal Worker.
- TLS 443 with native-tls / vendored OpenSSL and certificate verification; HTTP 80 is a fallback transport without TLS.
- On mobile networks, media is sent directly through CF WebSocket when CF Media is enabled. Domain rotation takes errors and HTTP 429 into account; MsgSplitter is kept in the public WS bridge.
- HTTP_MEDIA is not used. Experimental DPI profiles and Upstream SOCKS5 have been removed from settings and are disabled at startup.
- Three verifiable profiles, a log, control from the notification, and update checks.

## Installation

APK files and SHA-256 checksums are available in the [releases of this fork](https://github.com/pvtarget-glitch/tg-ws-proxy-android/releases).
