---
repo: "NikiTea/vpn-builder"
name: "vpn-builder"
description: "Desktop wizard for Cloudflare Pages + BPB Worker Panel and Gcore CDN. Multiple profiles, subscription QR codes and a system proxy for Windows, macOS and Linux."
originalDescription: "Desktop wizard for Cloudflare Pages + BPB Worker Panel and Gcore CDN. Multiple profiles, subscription QR codes and a system proxy for Windows, macOS and Linux."
descriptionLang: "ru"
readmeQualityOk: true
url: "https://github.com/NikiTea/vpn-builder"
homepage: "https://nikitea.github.io/vpn-builder/"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [69, 26]
topics: ["bpb-worker-panel", "cloudflare", "cloudflare-pages", "electron", "gcore", "linux", "macos", "proxy", "sing-box", "socks5"]
stars: 1
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 6
createdAt: "2026-12-14T21:11:52Z"
lastCommitAt: "2026-12-21T21:43:03Z"
lastReleaseAt: "2026-12-21T21:26:55Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 60
maintainers: ["NikiTea"]
openGraphImageUrl: "https://opengraph.githubassets.com/a7497d1e524b985fd8800d0b3c1b0fb052bf49e7395d034c5cb222b6631c2098/NikiTea/vpn-builder"
discussionCount: 1
promoted: true
postedAt: "2026-12-22T12:58:32.676Z"
---

# VPN Builder

**[Choose a build and verify SHA-256](https://nikitea.github.io/vpn-builder/)** · [Latest release](https://github.com/NikiTea/vpn-builder/releases/latest) · [Manual setup](https://github.com/NikiTea/cloudflare-vpn) · [English](https://github.com/NikiTea/vpn-builder/blob/HEAD/README.en.md)

A wizard for Windows, macOS and Linux that helps you deploy BPB Worker Panel to your Cloudflare Pages account, set up Gcore CDN, and get a QR code for your phone. You don't need to rent a VPS. You will need Cloudflare and Gcore accounts. Availability and plan limits depend on the providers.

**New in [1.2.2](https://github.com/NikiTea/vpn-builder/releases/tag/v1.2.2)** — the **"My VPN"** screen. It shows the connection status and the subscription QR code. Click **"Check connection"** to see whether the subscription is available and which Gcore nodes respond. If the local proxy is running, the app will also check the request through it separately.

The subscription and nodes are checked directly. The built-in client uses the system HTTP/SOCKS proxy. Applications that ignore proxy settings may connect directly.
