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
topics: ["dns", "dnscrypt", "dns-server", "dnssec", "doh", "doq", "dot", "go", "recursive-dns", "anonymized-dnscrypt"]
stars: 45
forks: 15
openIssues: 0
closedIssues: 4
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2022-05-03T03:04:10Z"
lastCommitAt: "2026-12-29T08:09:23Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 61
maintainers: ["hezhijie0327"]
openGraphImageUrl: "https://opengraph.githubassets.com/cc12679cfdc3642cf9f89dafb4409e304938708350b1b7efa69a0c3f1367c434/hezhijie0327/ZJDNS"
---

# ZJDNS

高性能递归 DNS 服务器：完整 DNSSEC 信任链、五层防污染、全协议加密传输（DoT / DoQ / DoH / DoH3 / DTLS / DNSCrypt / TLCP / DTLCP）、ODoH 匿名查询与匿名 DNSCrypt 中继。Go 1.27 实现，纯 Go 交叉编译（`CGO_ENABLED=0`），KTLS 内核卸载。

- 协议栈：Plain DNS / DoT / DoQ / DoH / DoH3 / ODoH / DTLS / DNSCrypt（含 PQ）/ TLCP / DTLCP，支持同一端口多协议共享

## 特性

### DNS 解析

- **递归解析**：从根服务器逐级走到权威服务器；QNAME 最小化（[RFC 9156](https://github.com/hezhijie0327/ZJDNS/blob/HEAD/docs/rfc/rfc9156.txt)）；zone-cut 委派缓存（NS + DS）让子域查询跳过已知层级；CNAME 链循环检测与 [DNAME](https://github.com/hezhijie0327/ZJDNS/blob/HEAD/docs/rfc/rfc6672.txt) 子树重定向；glue 仅作地址提示、可信 NS 地址由独立解析写入（[RFC 9471](https://github.com/hezhijie0327/ZJDNS/blob/HEAD/docs/rfc/rfc9471.txt)）
- **上游转发**：多上游并发查询、首胜策略；`fallback` 兜底上游仅在主上游超时或全失败后采纳；同 key 并发 miss 合并为一次上游查询；**上游失败熔断**——连续 3 次失败的上游冷却 10s，期间只在无健康主上游时才重试，一次成功即恢复
- **失败负缓存**（[RFC 9520](https://github.com/hezhijie0327/ZJDNS/blob/HEAD/docs/rfc/rfc9520.txt)）：SERVFAIL / DNSSEC 验证失败按 5s 起指数退避缓存（封顶 5min），命中不发出任何上游查询；客户端取消与策略拒绝不缓存
- **负缓存**（[RFC 2308](https://github.com/hezhijie0327/ZJDNS/blob/HEAD/docs/rfc/rfc2308.txt)）：NXDOMAIN/NODATA 按 min(SOA MINIMUM, SOA TTL) 缓存；**NXDOMAIN 子树切割**（…
