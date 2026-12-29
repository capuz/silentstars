---
repo: "jadrens/calibox-core"
name: "calibox-core"
description: "Cross-platform, rule-based proxy core in Rust"
originalDescription: "Cross-platform, rule-based proxy core in Rust"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/jadrens/calibox-core"
homepage: "https://jadrens.github.io/calibox-core/"
language: "Rust"
languages: ["Rust"]
languagePcts: [85]
topics: ["bbr", "censorship-circumvention", "ebpf", "hysteria2", "proxy", "proxy-client", "proxy-server", "quic", "reality", "rust"]
stars: 20
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-12-16T04:32:41Z"
lastCommitAt: "2026-12-29T10:28:54Z"
lastReleaseAt: "2026-12-27T11:39:09Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 43
maintainers: ["jadrens"]
openGraphImageUrl: "https://opengraph.githubassets.com/49a7cf72411c543202855290a0dcf3ac019192194f5ac67ae031215309e6db08/jadrens/calibox-core"
discussionCount: 0
---

calibox-core is a network proxy core written in Rust. It takes over traffic from the local machine or LAN and, according to the rules you write, decides whether each connection goes direct, is blocked, or is forwarded through a proxy server. The same program can run as a client or as a server.

It belongs to the same category of software as [Xray](https://github.com/XTLS/Xray-core), [mihomo](https://github.com/MetaCubeX/mihomo), and [sing-box](https://github.com/SagerNet/sing-box). It supports common proxy protocols and also implements three in-house protocols:

- **[DirTLS](https://jadrens.github.io/calibox-core/zh/docs/protocols/dirtls/)**: removes the TLS-in-TLS signature, reducing handshake round trips and duplicate encryption. [Configuration guide](https://jadrens.github.io/calibox-core/zh/docs/protocols/dirtls/#qi-yong-dirtls).
- **[ADTP](https://jadrens.github.io/calibox-core/zh/docs/protocols/adtp/)**: for links with high packet loss or that rate-limit UDP.
- **[LFP](https://jadrens.github.io/calibox-core/zh/docs/protocols/lfp/)**: an extremely lightweight L3 proxy protocol that avoids being identified as a proxy due to inconsistent TCP and TLS handshake latency.
