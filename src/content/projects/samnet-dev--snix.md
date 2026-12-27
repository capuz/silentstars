---
repo: "SamNet-dev/snix"
name: "snix"
description: "Cross-platform SNI-spoofing DPI-bypass proxy. Single binary, no cgo. Go rewrite of patterniha/SNI-Spoofing."
readmeQualityOk: true
url: "https://github.com/SamNet-dev/snix"
homepage: "https://snix.sh"
language: "Go"
languages: ["Go"]
languagePcts: [91]
stars: 83
forks: 8
openIssues: 2
closedIssues: 1
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2026-04-18T19:25:07Z"
lastCommitAt: "2026-12-27T07:43:05Z"
lastReleaseAt: "2026-04-18T19:30:49Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 77
undervaluedScore: 12
maintainers: ["SamNet-dev"]
openGraphImageUrl: "https://opengraph.githubassets.com/1fe93212b5999f0188a1f4dc4614a5e230c372e9496333a1de6e0f35d10635f0/SamNet-dev/snix"
---

# 🛰️ snix

> **Cross-platform SNI-spoofing DPI-bypass proxy.** Single binary. No cgo. Batteries included.

snix tricks DPI censorship systems into accepting your TLS connections by
injecting a fake ClientHello with a whitelisted SNI during the TCP
handshake. The real TLS handshake then proceeds unobstructed. It is a Go
rewrite of [patterniha/SNI-Spoofing](https://github.com/patterniha/SNI-Spoofing),
expanded with multi-platform backends, anti-fingerprinting, a TUI, and a
built-in network scanner.

> 📖 **New here?** Read the full walkthrough:
> - 🇬🇧 **[GUIDE.md](https://github.com/SamNet-dev/snix/blob/HEAD/GUIDE.md)** — zero-to-finish in English.
> - 🇮🇷 **[GUIDE-fa.md](https://github.com/SamNet-dev/snix/blob/HEAD/GUIDE-fa.md)** — صفر تا صد به فارسی.
>
> Both cover every step from signing up for Cloudflare through a working
> bypass, including Xray client configs and optional domain setup. Start
> there if this is the first time you've set up any circumvention tool.
> The README below is the short reference for everyone else.
