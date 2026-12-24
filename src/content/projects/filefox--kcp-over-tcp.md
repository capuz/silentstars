---
repo: "filefox/kcp-over-tcp"
name: "kcp-over-tcp"
description: "High-performance KCP-over-FakeTCP proxy with Xray-style TLS 1.3 camouflage, fastcgo assembly trampolines, VLESS/SOCKS5 & Clash integration"
readmeQualityOk: true
url: "https://github.com/filefox/kcp-over-tcp"
language: "Go"
languages: ["Go"]
languagePcts: [91]
stars: 54
forks: 11
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-14T00:37:54Z"
lastCommitAt: "2026-12-24T12:29:31Z"
lastReleaseAt: "2026-12-18T10:54:50Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 44
maintainers: ["filefox"]
openGraphImageUrl: "https://opengraph.githubassets.com/34bf7c7fbaae720e9e6fd05caba21bf738db222e5e98f33bbf8896b27f7defae/filefox/kcp-over-tcp"
---

# kcp-over-tcp

**High-Performance IPv4/IPv6 KCP-over-FakeTCP Proxy: Optional TLS 1.3 Camouflage, `:443` Port Sharing, Adaptive FEC & Clash Support**

**English** | [简体中文](https://github.com/filefox/kcp-over-tcp/blob/HEAD/README.zh-CN.md)

---

`kcp-over-tcp` tunnels **KCP** inside a **stateful Fake-TCP** transport to avoid TCP-over-TCP meltdown and kernel `RST` interference on high-loss or UDP-throttled links, ideal for low-latency cross-network proxying and Clash gateways.
