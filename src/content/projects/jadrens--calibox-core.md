---
repo: "jadrens/calibox-core"
name: "calibox-core"
description: "Cross-platform, rule-based proxy core in Rust"
readmeQualityOk: true
url: "https://github.com/jadrens/calibox-core"
homepage: "https://jadrens.github.io/calibox-core/"
language: "Rust"
languages: ["Rust"]
languagePcts: [84]
topics: ["bbr", "censorship-circumvention", "ebpf", "hysteria2", "proxy", "proxy-client", "proxy-server", "quic", "reality", "rust"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-12-16T04:32:41Z"
lastCommitAt: "2026-12-27T16:23:10Z"
lastReleaseAt: "2026-12-27T11:39:09Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 50
maintainers: ["jadrens"]
openGraphImageUrl: "https://opengraph.githubassets.com/a4fa5a6d199741238abe707f0e05076dbc9382251c84c5dc088ef72a75ed4930/jadrens/calibox-core"
---

calibox-core 是用 Rust 编写的网络代理内核。它接管本机或局域网的流量，按你写的规则决定每条连接直连、拦截，还是经由代理服务器转发。同一个程序既可以做客户端，也可以做服务端。

它和 [Xray](https://github.com/XTLS/Xray-core)、[mihomo](https://github.com/MetaCubeX/mihomo)、[sing-box](https://github.com/SagerNet/sing-box) 属于同一类软件，支持常见的代理协议，并另外实现了三个自研协议：

- **[DirTLS](https://jadrens.github.io/calibox-core/zh/docs/protocols/dirtls/)**：消除 TLS in TLS 特征，减少握手往返和重复加密。
- **[ADTP](https://jadrens.github.io/calibox-core/zh/docs/protocols/adtp/)**：用于丢包高，或对 UDP 限速的线路。
- **[LFP](https://jadrens.github.io/calibox-core/zh/docs/protocols/lfp/)**：极其轻量的 L3 代理协议，避免因 TCP 和 TLS 握手延迟不一致而被识别为代理。

**[文档](https://jadrens.github.io/calibox-core/zh/)** · [English docs](https://jadrens.github.io/calibox-core/en/) · [下载](https://github.com/jadrens/calibox-core/releases) · [在线面板](https://cbox.calico.moe) · [面板演示](https://jadrens.github.io/calibox-core/dashboard/)

> **Note**
>
> 目前只有预发布版（alpha），配置格式和自研协议仍可能变化，升级时请同时更新客户端和服务端。
