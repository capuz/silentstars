---
repo: "DejavuMoe/warpsocks"
name: "warpsocks"
description: "Cloudflare WARP as a SOCKS5 proxy (TCP/UDP) in a tiny container — consumer, WARP+ and Zero Trust, kernel WireGuard + hev-socks5-server. 在微型容器中将 Cloudflare WARP 用作 SOCKS5 代理（TCP/UDP）——支持 Consumer、WARP+ 和 Zero Trust，内核 WireGuard + hev-socks5-server"
readmeQualityOk: true
url: "https://github.com/DejavuMoe/warpsocks"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["cloudflare-warp", "cloudflare-zero-trust", "docker", "golang", "ipv6", "proxy", "socks5", "socks5-proxy", "warp", "wireguard"]
stars: 14
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-11-29T15:16:52Z"
lastCommitAt: "2026-12-05T12:31:01Z"
lastReleaseAt: "2026-11-29T17:27:13Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 69
undervaluedScore: 31
maintainers: ["DejavuMoe"]
openGraphImageUrl: "https://opengraph.githubassets.com/0ef8cd0d14f996d044b8410348a5b3e498b7c5008206ebcc68d1ea4b3b0bfcc3/DejavuMoe/warpsocks"
---

# warpsocks

**English** | [简体中文](https://github.com/DejavuMoe/warpsocks/blob/HEAD/README.zh-CN.md) | [繁體中文](https://github.com/DejavuMoe/warpsocks/blob/HEAD/README.zh-TW.md) | [日本語](https://github.com/DejavuMoe/warpsocks/blob/HEAD/README.ja.md)

A small container that turns [Cloudflare WARP](https://one.one.one.one/) into a SOCKS5 proxy (TCP and UDP).

- Consumer WARP (no account), WARP+ and Cloudflare Zero Trust (service token)
- IPv4 and IPv6 egress, even on an IPv4-only host
- Kernel WireGuard + [hev-socks5-server](https://github.com/heiher/hev-socks5-server); no official client
- ~3.3 MB image download, ~2 MiB memory at idle; about twice the download speed of the official client on one vCPU
- Registers once and keeps the identity; repairs the tunnel on its own
