---
repo: "benyamin-git/Kumiho"
name: "Kumiho"
description: "Unofficial Firefox-account VPN client for Linux, Windows 11, Android phones, and Android TV."
readmeQualityOk: true
url: "https://github.com/benyamin-git/Kumiho"
language: "Go"
languages: ["Go", "Kotlin"]
languagePcts: [47, 43]
topics: ["cli", "firefox", "golang", "linux", "systemd", "vpn", "gui", "tui", "windows", "wintun"]
stars: 10
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2026-10-08T14:45:56Z"
lastCommitAt: "2026-12-21T14:41:33Z"
lastReleaseAt: "2026-10-23T10:24:57Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 49
maintainers: ["benyamin-git"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1410508447/a391a394-a0f7-4421-81b6-f4222db617d5"
---

# Kumiho

[فارسی](https://github.com/benyamin-git/Kumiho/blob/HEAD/README.fa.md)

Kumiho is an unofficial desktop and mobile client for the free
Firefox-account VPN. Use your own Firefox account on **Linux**, **Windows 11**,
**Android phones** or **Android TV** — with a native app on every platform.

It is a real system tunnel, not a browser extension: a Linux TUN device or a
Windows Wintun adapter carries all traffic through Mozilla's Fastly edge over
HTTP/2 CONNECT. Android embeds the same Go engine in a `VpnService` app.
Kumiho signs in with Firefox Accounts (password or browser, 2FA aware), finds
the nearest server, and keeps the tunnel alive with an optional kill switch.

**Not affiliated with or endorsed by Mozilla.** See the
[disclaimer](#disclaimer).
