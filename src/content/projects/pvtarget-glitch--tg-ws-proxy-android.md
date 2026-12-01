---
repo: "pvtarget-glitch/tg-ws-proxy-android"
name: "tg-ws-proxy-android"
description: "Unofficial build of the Android version of tg-ws-proxy with a CF fix after the 16.11.2026 block: a local MTProto proxy server that proxies through CF or without it, for partial bypass of Telegram loading problems"
originalDescription: "Неофициальная сборка Android-версии tg-ws-proxy с исправлением CF после блокировки 16.11.2026 — локальный прокси-сервер MTProto с проксированием через CF или без для частичного обхода проблем загрузки Telegram"
descriptionLang: "ru"
readmeQualityOk: true
url: "https://github.com/pvtarget-glitch/tg-ws-proxy-android"
language: "Rust"
languages: ["Rust", "Kotlin"]
languagePcts: [48, 43]
stars: 7
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 19
recentReleases: 10
createdAt: "2026-11-18T08:19:17Z"
lastCommitAt: "2026-12-01T21:49:46Z"
lastReleaseAt: "2026-11-20T17:55:36Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 45
maintainers: ["pvtarget-glitch"]
openGraphImageUrl: "https://opengraph.githubassets.com/61e6af5852ab4c48f3dcde065bcf7a61107a3187900e7572b83c7e250250183f/pvtarget-glitch/tg-ws-proxy-android"
---

**Unofficial fork of TG WS Proxy Android**: a local MTProto proxy for Telegram on Android, with a native Rust engine and a Kotlin / Jetpack Compose (Material 3) interface. The main goal of this version is stable connection and diagnostics across different networks, including Wi-Fi and mobile.

## Features of v1.2.6.0

- A local proxy for Telegram that works without root and VpnService; it does not redirect the whole device's traffic.
- Automatic selection of a transport strategy on mobile networks, route checking, and manual profile selection. Built-in experimental Multi-Split and Split + OOB profiles, plus regular WS/WSS, CF, and SNI-fronting profiles.
- Handling of network changes, refreshing of idle connections, resetting of network errors, limiting of parallel attempts, and WebSocket pools.
- Separate route evaluation for chats and media, separate failure lists, and a CF media queue. Real service limits, including HTTP 429, are taken into account.
- Personal Cloudflare Worker: a setup wizard, separate media routing, support for Telegram media domains in the new template, and independent checking of two WebSocket routes.
