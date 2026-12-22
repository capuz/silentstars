---
repo: "naiba/proxy-in-a-box"
name: "proxy-in-a-box"
description: ":package: Automatic proxy pool for web scraping - crawls, validates, and rotates proxies with rate limiting and MITM support"
readmeQualityOk: true
url: "https://github.com/naiba/proxy-in-a-box"
language: "Go"
languages: ["Go"]
languagePcts: [92]
topics: ["proxies", "proxy-list", "crawler", "golang", "http-proxy", "mitm", "proxy-pool", "proxy-server", "web-scraping"]
stars: 44
forks: 6
openIssues: 0
closedIssues: 3
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2018-07-11T01:23:42Z"
lastCommitAt: "2026-12-22T12:59:19Z"
lastReleaseAt: "2026-03-08T04:51:28Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 77
undervaluedScore: 40
maintainers: ["naiba"]
openGraphImageUrl: "https://opengraph.githubassets.com/04e1d9acc556ea8f91d570cc9f1376c9b75d7ef3f86eca0ae2ebb76402d375ee/naiba/proxy-in-a-box"
---

# Proxy-in-a-Box

Automatic proxy pool for web scraping. Crawls proxies from YAML-defined sources, validates them, and provides HTTP/HTTPS proxy servers with automatic rotation and TLS fingerprint spoofing.

[中文说明](https://github.com/naiba/proxy-in-a-box/blob/HEAD/README_zh.md)

## Features

- **YAML-driven sources** — All proxy sources defined as YAML configs with Lua scripting for complex logic
- **Headless browser scraping** — Render JavaScript pages on demand with [Moli](https://github.com/lexmount/moli). Ordinary lists use Go HTTP.
- **Auto-validation** — Concurrent proxy verification with configurable worker pool
- **Smart rotation** — Automatic proxy assignment based on domain and IP limits
- **TLS fingerprint spoofing** — Uses uTLS to mimic Chrome browser fingerprints
- **MITM support** — Built-in man-in-the-middle proxy for HTTPS traffic
- **SQLite storage** — Lightweight embedded database, no external dependencies
