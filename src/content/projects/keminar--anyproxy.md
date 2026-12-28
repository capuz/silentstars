---
repo: "keminar/anyproxy"
name: "anyproxy"
description: "Intelligent proxy & traffic-forwarding engine for Linux/macOS/Windows: domain routing, TUN global proxy, transparent proxy, and websocket intranet penetration."
readmeQualityOk: true
url: "https://github.com/keminar/anyproxy"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["anyproxy", "http", "https", "tcp", "golang", "proxifier", "charles", "quic", "socks5", "tun"]
stars: 33
forks: 7
openIssues: 1
closedIssues: 1
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2020-05-15T01:32:03Z"
lastCommitAt: "2026-12-28T14:41:09Z"
lastReleaseAt: "2026-09-18T09:24:05Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 87
undervaluedScore: 53
maintainers: ["keminar", "codex"]
openGraphImageUrl: "https://opengraph.githubassets.com/58113d5b4299ba43c827ecce79a3800ffba3dac404f5aa5ba003f383b5ef0b9f/keminar/anyproxy"
---

# Any Proxy

> 🌐 English · [中文](https://github.com/keminar/anyproxy/blob/HEAD/README_CN.md)

anyproxy is a cross-platform (Linux / macOS / Windows) **intelligent traffic forwarding and proxy engine**: it makes an egress decision for every connection at the granularity of domain name / GeoIP — direct locally, or forward through a multi-level upstream proxy (tunneld / socks5 / http) chain, with a single rule set governing "who goes direct, who goes through a proxy, who is denied".

It is also a unified client and server:
