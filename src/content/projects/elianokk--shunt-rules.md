---
repo: "elianokk/Shunt_Rules"
name: "Shunt_Rules"
description: "Routing configuration library for Mihomo and Loon, outputting .mrs and .lsr rules, and providing ready-to-use Mihomo config templates (including a NAS bare-core template)"
originalDescription: "Mihomo 和 Loon 的分流配置库，输出 .mrs 与 .lsr 规则，并提供开箱即用的 Mihomo 配置模板（含 NAS 裸核模板）"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/elianokk/Shunt_Rules"
language: "JavaScript"
languages: ["JavaScript", "Python"]
languagePcts: [61, 39]
topics: ["clash-meta", "loon", "mihomo", "proxy-rules", "ruleset", "rules"]
stars: 40
forks: 2
openIssues: 0
closedIssues: 70
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-02-11T05:07:56Z"
lastCommitAt: "2026-12-16T09:07:29Z"
status: "thriving"
tags: []
healthScore: 100
undervaluedScore: 49
maintainers: ["github-actions[bot]", "elianokk"]
openGraphImageUrl: "https://opengraph.githubassets.com/699935233e2b2be39add414affa03eee1058e16a9d994bbed4f4911c62a04993/elianokk/Shunt_Rules"
---

# Routing Configuration Library

     

A simple rule list, or an intelligent set of Mihomo override configs: one-click automatic node sorting, TLS anti-blocking disguise, and domestic/foreign traffic routing.

* **Mihomo (.mrs)**: Dual generation strategy that splits domains into exact matches and wildcard matches, solving the problem of missed subdomain matching
* **Loon (.lsr)**: IP rules with the `no-resolve` attribute prepended, reducing unnecessary DNS resolution

* **Global_CN**: Overseas domains that can connect directly; can be set to go DIRECT; ad-related noise removed
* **GeoSite_CN**: Removes overseas businesses of major domestic companies and overseas direct-connect domains, keeping purely mainland-native domains
* **GeoIP_CN**: Removes overseas IP ranges such as Cloudflare/Google, keeping only IPs physically located in mainland China

* **AI_Rules**: Aggregates mainstream AI platforms (ChatGPT, Claude, Gemini, etc.) and AI developer platforms
* **Game_Proxy**: Purely overseas gaming platforms, covering mainstream PC games, console platforms, major mobile game companies, and niche gaming communities
