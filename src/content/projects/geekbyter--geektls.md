---
repo: "geekbyter/geektls"
name: "geektls"
description: "spoof client tls(ja3,ja4,http2.0,http3.0,quic,tcp,clienthello....more)"
readmeQualityOk: true
url: "https://github.com/geekbyter/geektls"
language: "Go"
languages: ["Go"]
languagePcts: [80]
topics: ["client-hello", "http2-fingerprint", "http3-fingerprint", "ja3", "ja3-fingerprint", "ja4", "ja4-fingerprint", "tcp-fingerprint", "tls", "tls-fingerprint"]
stars: 28
forks: 2
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 8
createdAt: "2026-09-24T06:12:33Z"
lastCommitAt: "2026-12-29T05:35:53Z"
lastReleaseAt: "2026-12-29T05:35:56Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 71
undervaluedScore: 28
maintainers: ["geekbyter", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/978fefd2f4fa5750994fa8d6931330c7029692f8dd85b9b5b6f28f3b74d48506/geekbyter/geektls"
---

# geektls

多语言 TLS/HTTP 全栈指纹伪造库：对 **ClientHello 逐字节可控**，覆盖 TLS（JA3/JA4）、HTTP/2（Akamai 指纹 + HPACK 编码策略）、HTTP/3 + QUIC、TCP 四层指纹，提供 **Python / Node.js / Go** 三种语言的一等 API。

> 当前状态：TLS 与 HTTP/2 已交付，并经外部 oracle（tls.peet.ws）实测验证；HTTP/3 的 Chrome 149 已完成真机采集（QUIC 内层 JA4 与真机逐字符一致），Firefox / Safari H3 待实测；TCP 仅 TTL/MSS 可承诺（window / window_scale / options 仅 Linux 探测模式，不影响真实连接）。各维度精确现状见 [docs/capability-matrix.yml](https://github.com/geekbyter/geektls/blob/HEAD/docs/capability-matrix.yml)。

## 目录

- [功能矩阵](#功能矩阵)
- [安装](#安装)
- [快速上手](#快速上手)
- [命令行（geektls CLI）](#命令行geektls-cli)
- [指纹怎么传：整体与局部](#指纹怎么传整体与局部)
- [Python API 参考](#python-api-参考)
- [Node.js API 参考](#nodejs-api-参考)
- [Go API 参考](#go-api-参考)
- [使用场景](#使用场景)
- [预设体系](#预设体系)
- [自校验](#自校验)
- [性能摘要](#性能摘要)
- [与同类项目对比](#与同类项目对比)
- [已知边界与不足](#已知边界与不足)
- [开发与发布](#开发与发布)
- [文档索引](#文档索引)
- [非目标](#非目标)
