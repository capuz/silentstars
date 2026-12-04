---
repo: "ttrroyy/MRTT"
name: "MRTT"
description: "TURN-tunnel through VK and MAX call servers: Android client and server"
originalDescription: "Туннель через TURN-серверы звонков VK и MAX: Android-клиент и сервер"
descriptionLang: "ru"
readmeQualityOk: true
url: "https://github.com/ttrroyy/MRTT"
homepage: "https://t.me/raw_comm"
language: "Rust"
languages: ["Rust", "Kotlin"]
languagePcts: [48, 35]
topics: ["android", "censorship-circumvention", "jitsi", "turn", "vk", "vpn"]
stars: 74
forks: 6
openIssues: 0
closedIssues: 2
watchers: 2
contributors: 6
recentReleases: 3
createdAt: "2026-10-20T04:07:51Z"
lastCommitAt: "2026-12-04T04:38:40Z"
lastReleaseAt: "2026-12-04T04:41:09Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 99
undervaluedScore: 42
maintainers: ["ttrroyy", "SpaceNeuroX"]
openGraphImageUrl: "https://opengraph.githubassets.com/952d062ba442e7d0de4129038b3d56cdced4023145c695abdc3749dd6589b79d/ttrroyy/MRTT"
---

# MRTT

**Tunnel through the TURN servers of VK and MAX calls**

Android client and server for a tunnel through calls. The client sets up a VPN on the device and passes traffic through the TURN servers of VK or MAX calls, and the server on a VPS accepts it and sends it out to the internet. To the provider, the connection looks like an ordinary call.

## Features

**Two modes.** In client mode, the app signs in to your own VK or MAX account itself. In server-binding mode, a VK or MAX account is bound to the VPS, and then configs can be shared with other people, who don't need an account of their own. Access to TURN in this mode always goes through the MDTT DNS tunnel. In both modes there is no anonymous authorization.

**Server deployment.** The server is installed on a VPS directly from the app, and after installation the app provides a connection link. When deploying, the MRTT 1.0 server is replaced with a new one, and its data is saved to a backup.

**Cascade.** Traffic can be sent out to the internet through a second VPS.

**Profiles and subscriptions.** `mrtt://` links and `mrttsub://` subscriptions, profile groups, and exclusions for apps and sites.
