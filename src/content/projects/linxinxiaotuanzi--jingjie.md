---
repo: "linxinxiaotuanzi/JingJie"
name: "JingJie"
description: "JingJie Perimeter IDS/IPS (JingJie · Perimeter Intrusion Detection and Prevention System) — Self-hosted lightweight commercial perimeter IDS/IPS & NDR, Suricata Web GUI console, semantic dual-kernel, DPI-DLP (data leakage prevention), Counter-AI defense, PCAP slicing & full-traffic forensics, lightweight full-traffic forensics / traffic analysis / file reassembly / attack-chain situational awareness / threat intelligence (<1GB RAM)"
originalDescription: "靖界 · 边界入侵检测与防御系统 (JingJie Perimeter IDS/IPS) — Self-hosted lightweight commercial perimeter IDS/IPS & NDR, Suricata Web GUI console, semantic dual-kernel, DPI-DLP 数据防泄漏, Counter-AI defense, PCAP slicing & full-traffic forensics 轻量级全流量取证/流量分析/文件还原/攻击链态势感知/威胁情报 (<1GB RAM)"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/linxinxiaotuanzi/JingJie"
homepage: "https://openips.fondness.com.cn"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
topics: ["cybersecurity", "dlp", "ids", "ips", "ndr", "network-security", "suricata", "threat-intelligence", "blue-team", "data-loss-prevention"]
stars: 24
forks: 10
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2026-12-08T07:00:05Z"
lastCommitAt: "2026-12-29T08:02:49Z"
lastReleaseAt: "2026-12-16T05:58:24Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 79
undervaluedScore: 34
maintainers: ["linxinxiaotuanzi"]
openGraphImageUrl: "https://opengraph.githubassets.com/378935d3c09f0545afc657c17504e2a9d2f8eaa3928d21212aa8aa2b2f4b519a/linxinxiaotuanzi/JingJie"
---

# JingJie Perimeter IDS/IPS
### 靖界 · 边界入侵检测与防御系统

**Next-Generation Lightweight Commercial Perimeter IDS / IPS, Active Counter-AI Defense & Full-Traffic Forensics Platform**

---

## 👋 Introduction

**JingJie Perimeter IDS/IPS** (**靖界 · 边界入侵检测与防御系统**), built by **Beijing Qianyue Technology Co., Ltd.**, is a self-hosted, next-generation lightweight perimeter intrusion detection, active prevention, and full-traffic forensics platform.

Eliminating bloated Elasticsearch / ELK stacks (which typically demand 16–32 GB of RAM), JingJie delivers a minimalist dual-container architecture powered by a **C/Rust high-speed data plane**, a **pure-Go deep control plane**, and a **hot/cold SQLite WAL storage engine** with **`< 1 GB` resident memory**.

It protects enterprise perimeters, internal networks, and air-gapped environments against `SQLi`, `XSS`, `RCE`, `LFI`, `JNDI`, `SSRF`, `XXE`, `SSTI`, `WebShell`, `C2 Beaconing`, `DNS Tunneling`, `Bruteforce`, `Lateral Movement`, `Automated AI Pentest Agents`, and `Sensitive Data Exfiltration`.
