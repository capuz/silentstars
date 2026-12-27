---
repo: "zejiahuang/speed"
name: "speed"
description: "Android network acceleration tool: user-space TCP/IP stack + rule-based address acceleration"
originalDescription: "Android 网络加速工具：用户态 TCP/IP 内核 + 规则化地址加速"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/zejiahuang/speed"
language: "Rust"
languages: ["Rust", "Kotlin"]
languagePcts: [49, 46]
topics: ["android", "dns", "gplv3", "hosts", "jetpack-compose", "kotlin", "network", "proxy", "rust", "smoltcp"]
stars: 22
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-09-28T12:01:00Z"
lastCommitAt: "2026-12-27T09:36:25Z"
lastReleaseAt: "2026-10-17T09:34:06Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 77
undervaluedScore: 35
maintainers: ["zejiahuang"]
openGraphImageUrl: "https://opengraph.githubassets.com/1d876d1042e7de4cf94235296e96fa51a629507ade0056b72aad003afbb209fc/zejiahuang/speed"
---

# speed

[**Simplified Chinese**](https://github.com/zejiahuang/speed/blob/HEAD/README.md) · [English](https://github.com/zejiahuang/speed/blob/HEAD/README.en.md)

**Android network bypass tool · No root by default**

Domains matched in the rule table are dialed using the addresses the rules specify; all other traffic connects directly, unchanged.

[Download](#下载) · [How it works](#工作原理) · [Build from source](#从源码构建) · [Disclaimer](https://github.com/zejiahuang/speed/blob/HEAD/DISCLAIMER.md)

---

## What problem it solves

Some services can't be reached on your network. The cause isn't that the service itself is unavailable, but that **the address the domain resolves to** doesn't work for you.
The same service usually has entry points at several addresses, so switching to another address lets you connect. The only problem is knowing which one to switch to.

`speed` fills in that step: it ships with a rule table of “domain → known working address,” and intercepts connections before the system hands them off. If a domain is in the table, it dials the address from the table instead.
