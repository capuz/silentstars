---
repo: "hezhijie0327/ZJDNS"
name: "ZJDNS"
description: "High-performance recursive DNS server — DNSSEC, five anti-spoofing layers, full encrypted transport (DoT/DoQ/DoH/DoH3/DTLS/DNSCrypt/TLCP/DTLCP), oDoH + anonymized-DNSCrypt relays, optional key rotation, KTLS."
readmeQualityOk: true
url: "https://github.com/hezhijie0327/ZJDNS"
homepage: "https://www.zhijie.online/projects/zjdns/"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["dns", "dnscrypt", "dns-server", "dnssec", "doh", "doq", "dot", "go", "privacy", "recursive-dns"]
stars: 46
forks: 15
openIssues: 0
closedIssues: 4
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2022-05-03T03:04:10Z"
lastCommitAt: "2026-12-06T12:27:17Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 61
maintainers: ["hezhijie0327"]
openGraphImageUrl: "https://opengraph.githubassets.com/991fe8ea0738a927fb990e9af3d323026b15094709f47842c12f4be013ce047b/hezhijie0327/ZJDNS"
---

# ZJDNS

高性能递归 DNS 服务器：DNSSEC 完整信任链、五层防污染、纯内存缓存、全协议加密传输（DoT / DoQ / DoH / DoH3 / DTLS / (PQ)DNSCrypt / TLCP / DTLCP）、oDoH 匿名查询（RFC 9230）与匿名 DNSCrypt 中继，KTLS 内核卸载。Go 1.27，纯 Go 交叉编译（`CGO_ENABLED=0`）。工程契约与架构见 [AGENTS.md](https://github.com/hezhijie0327/ZJDNS/blob/HEAD/AGENTS.md)。

## 特性

### DNS 解析

- **递归解析**：从 IANA 根服务器逐级走到权威服务器，完整 DNSSEC 信任链；QNAME 最小化（[RFC 9156](https://github.com/hezhijie0327/ZJDNS/blob/HEAD/docs/rfc/rfc9156.txt)，默认启用）；zone-cut 委派缓存（NS + DS，LRU）让子域查询跳过已知层级；CNAME 链最大 16 级防循环
- **上游转发**：多上游并发查询、首胜策略；`fallback` 上游并发但只在主上游超时/全失败后采纳（EDE 65280 标记、全链不缓存）；`protocol: "recursive"` 显式纯递归
- **并发去重**：同 key 并发 miss 合并为一次上游查询
- **紧凑否认**：[RFC 9824](https://github.com/hezhijie0327/ZJDNS/blob/HEAD/docs/rfc/rfc9824.txt) —— 出站查询设 CO 位，上游 NXNAME 信号自动恢复 NXDOMAIN 语义
- **分片避免**：[RFC 9715](https://github.com/hezhijie0327/ZJDNS/blob/HEAD/docs/rfc/rfc9715.txt) —— UDP 响应 1400 字节上限，超限 TC + TCP 重试
- **多类型捆绑**：[RFC 10029](https://github.com/hezhijie0327/ZJDNS/blob/HEAD/docs/rfc/rfc10029.txt) —— `upstream[*].mqtype`（如 `[1, 28]`）一次查询带回 A + AAAA，合并记录 warm 缓存并从客户端响应剥离
