---
repo: "maozdemir/GKI-Tether-Shield"
name: "GKI-Tether-Shield"
description: "🔥 Ultimate Android GKI Tethering Suite: Bypass carrier hotspot limits (TTL=64), GoodbyeDPI SNI splitting, Encrypted DoH Proxy, and Anti-Bufferbloat QoS for Magisk / KernelSU / APatch."
readmeQualityOk: true
url: "https://github.com/maozdemir/GKI-Tether-Shield"
language: "Go"
languages: ["Go", "HTML"]
languagePcts: [58, 29]
topics: ["android-16", "apatch", "bufferbloat", "carrier-bypass", "dns-over-https", "doh", "dpi-bypass", "fq-codel", "gki", "goodbyedpi"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 8
createdAt: "2026-08-23T20:15:48Z"
lastCommitAt: "2026-12-16T14:46:38Z"
lastReleaseAt: "2026-11-02T12:24:21Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 53
maintainers: ["maozdemir"]
openGraphImageUrl: "https://opengraph.githubassets.com/764fdbfba77a9eac56e2bdffee8c26dff5d378a0244062d9838cfeae2eef9369/maozdemir/GKI-Tether-Shield"
discussionCount: 0
---

# 🛡️ GKI-Tether-Shield

---

## 📑 Table of Contents

- [⚡ The Problem: Why Old Modules Broke](#-the-problem-why-old-modules-broke-on-modern-android)
- [📊 Feature Comparison Matrix](#-feature-comparison-matrix)
- [🚀 Key Architectural Features](#-key-architectural-features)
- [📱 Zero-Icon Companion Manager & WebUI](#-zero-icon-companion-manager--webui)
- [⚙️ Configuration (`config.conf`)](#️-configuration-configconf)
- [📥 Installation](#-installation)
- [🔍 Verification & Testing](#-verification--testing)
- [❓ Frequently Asked Questions (FAQ)](#-frequently-asked-questions-faq)
- [🛠️ Building from Source](#️-building-from-source)
- [📄 License](#-license)

---

## ⚡ The Problem: Why Old Modules Broke on Modern Android

On modern Android GKI kernels (kernel versions 5.4, 5.10, 5.15, 6.1, 6.6, 6.12+), Google completely removed the legacy Netfilter kernel targets `CONFIG_IP_NF_TARGET_TTL` and `CONFIG_IP6_NF_TARGET_HL`. As a result, classic iptables commands (`iptables -t mangle -j TTL --ttl-set 64`) fail unconditionally:

```text
Warning: Extension TTL revision 0 not supported, missing kernel module?
iptables: No chain/target/match by that name.
```
