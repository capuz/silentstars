---
repo: "ChenYilong/CYLCURLNetworking"
name: "CYLCURLNetworking"
description: "Networking based on curl"
readmeQualityOk: true
url: "https://github.com/ChenYilong/CYLCURLNetworking"
language: "C"
languages: ["C", "Swift"]
languagePcts: [51, 27]
stars: 48
forks: 6
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 2
createdAt: "2017-07-20T07:54:26Z"
lastCommitAt: "2026-12-24T10:46:41Z"
lastReleaseAt: "2026-12-15T02:15:26Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 89
undervaluedScore: 53
maintainers: ["ChenYilong"]
openGraphImageUrl: "https://opengraph.githubassets.com/fe9db03d89bf805c5013de2fdfca7a1bbf022c135f27621c932042ce8acc850e/ChenYilong/CYLCURLNetworking"
---

# CYLCURLNetworking

Networking for CYLWeb on every platform, built on Cronet (Chromium's network stack), with IP direct connection (HTTPDNS) that keeps the host name for SNI and certificate checks.

CYLWeb 全平台网络库：基于 Cronet（Chromium 网络栈），支持 IP 直连（HTTPDNS），SNI 与证书校验仍使用域名。

| Platform | Package | Underlying stack | Status |
| --- | --- | --- | --- |
| iOS (SPM), Alamofire-style Swift API | product `CYLCURLNetworking` ([docs](https://github.com/ChenYilong/CYLCURLNetworking/blob/HEAD/docs/CYLCURLNetworking.md)) | calls Cronet directly; `resolve` / `connectTo` SNI headers; iOS 15+ | verified on an iOS 27.2 simulator |
| iOS (SPM), one entry over two engines | product `CYLNetworkEngine` ([docs](https://github.com/ChenYilong/CYLCURLNetworking/blob/HEAD/docs/Network-Engines.md), [protocols](https://github.com/ChenYilong/CYLCURLNetworking/blob/HEAD/docs/Network-Engine-Protocols.md)) | libcurl (default) or Cronet, by package trait; `CYLNetworkEngineProtocol` covers the CYLCurl interfaces | in 1.101.2 and later (SwiftPM `from: "1.101.2"`; Swift tools 6.1); tested on an iOS 26.1 simulator |
