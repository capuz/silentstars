---
repo: "chandler0149/proxylb"
name: "proxylb"
description: "A multi-feature loadbalancer with support for mtproto,socks5,shadowsocks"
originalDescription: "A multi-feature loadbalancer with support for mtproto,socks5,shadowsocks"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/chandler0149/proxylb"
language: "Rust"
languages: ["Rust"]
languagePcts: [84]
stars: 26
forks: 4
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-05-11T08:30:16Z"
lastCommitAt: "2026-11-29T12:21:06Z"
lastReleaseAt: "2026-07-08T03:40:43Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 76
undervaluedScore: 12
maintainers: ["chandler0149"]
openGraphImageUrl: "https://opengraph.githubassets.com/4824ee4afdfce8efa1d4cb5d2bbbbefdced9b3801ae3a065733154e2283cfb13/chandler0149/proxylb"
---

# ProxyLB

[English](https://github.com/chandler0149/proxylb/blob/HEAD/README_en.md) | [简体中文](https://github.com/chandler0149/proxylb/blob/HEAD/README.md)

A high-performance proxy load balancer written in Rust. Supports SOCKS5, Shadowsocks, HTTP, and MTProto inbound protocols, with built-in load balancing, health checks, and zero-downtime hot reload.

---

## 🛠️ Features

### Protocols and Transport Layer
- **Inbound:** SOCKS5 (TCP/UDS/UDP, optional authentication and TLS), Shadowsocks (TCP/UDP, AEAD encryption), HTTP (`CONNECT` tunneling and `GET` proxying, optional Basic Auth and TLS), MTProto (FakeTLS, usable as a Telegram proxy).
- **Outbound:** Direct, SOCKS5h (TCP/UDS/UDP), Shadowsocks (TCP/UDP).
- **Transport:** Both inbound and outbound support TCP, UDP, and Unix domain sockets (UDS).
- **Built-in FRPC remote forwarding:** Natively compatible with the [`fatedier/frp`](https://github.com/fatedier/frp) (`frps`) protocol. Supports configuring multiple remote `frps` servers, HashiCorp Yamux multiplexing (`tcp_mux`), TLS transport, and a prewarmed work connection pool (`pool_count`).
