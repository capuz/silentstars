---
repo: "hezhijie0327/ZJDNS"
name: "ZJDNS"
description: "High-performance recursive DNS server — DNSSEC, five anti-spoofing layers, full encrypted transport (DoT/DoQ/DoH/DoH3/DTLS/DNSCrypt/TLCP/DTLCP), oDoH + anonymized-DNSCrypt relays, optional key rotation, KTLS."
readmeQualityOk: true
url: "https://github.com/hezhijie0327/ZJDNS"
homepage: "https://www.zhijie.online/projects/zjdns/"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["dns", "dnscrypt", "dns-server", "dnssec", "doh", "doq", "dot", "go", "privacy", "recursive-dns"]
stars: 45
forks: 15
openIssues: 0
closedIssues: 4
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2022-05-03T03:04:10Z"
lastCommitAt: "2026-12-22T08:20:55Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 61
maintainers: ["hezhijie0327"]
openGraphImageUrl: "https://opengraph.githubassets.com/a2816ab2b92b2d18d333769846555baa018c24f2ce1c105a7fe78acc7faff443/hezhijie0327/ZJDNS"
---

# ZJDNS

高性能递归 DNS 服务器：完整 DNSSEC 信任链、五层防污染、全协议加密传输（DoT / DoQ / DoH / DoH3 / DTLS / DNSCrypt / TLCP / DTLCP）、ODoH 匿名查询与匿名 DNSCrypt 中继。Go 1.27 实现，纯 Go 交叉编译（`CGO_ENABLED=0`），KTLS 内核卸载。

- 协议栈：Plain DNS / DoT / DoQ / DoH / DoH3 / ODoH / DTLS / DNSCrypt（含 PQ）/ TLCP / DTLCP，支持同一端口多协议共享
- 关键链接：工程契约与架构见 [AGENTS.md](https://github.com/hezhijie0327/ZJDNS/blob/HEAD/AGENTS.md)，文档导航见 [docs/README.md](https://github.com/hezhijie0327/ZJDNS/blob/HEAD/docs/README.md)，完整配置示例见 [config.example.json](https://github.com/hezhijie0327/ZJDNS/blob/HEAD/config.example.json)，RFC 合规逐条清单见 [docs/rfc/guideline.md](https://github.com/hezhijie0327/ZJDNS/blob/HEAD/docs/rfc/guideline.md)（128 条目 / 95 条完整合规）
