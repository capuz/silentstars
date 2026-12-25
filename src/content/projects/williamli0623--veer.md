---
repo: "WilliamLi0623/veer"
name: "veer"
description: "Tiny Rust + eBPF daemon that detects one-way latency shifts between Linux nodes and steers each direction via SRv6 / SR-MPLS. PTP / Controller free"
readmeQualityOk: true
url: "https://github.com/WilliamLi0623/veer"
homepage: "https://williamli0623.github.io/veer/"
language: "Rust"
languages: ["Rust"]
languagePcts: [79]
topics: ["ebpf", "rust", "segment-routing", "srv6", "traffic-engineering", "homelab", "linux-kernel", "multi-cloud", "overlay-network", "routing"]
stars: 12
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-12-19T15:57:52Z"
lastCommitAt: "2026-12-25T03:39:34Z"
lastReleaseAt: "2026-12-22T15:51:01Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 90
undervaluedScore: 53
maintainers: ["WilliamLi0623"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1503427242/046d6c5f-7fc1-402c-8979-7495df135ae6"
discussionCount: 2
---

**English** | [简体中文](https://github.com/WilliamLi0623/veer/blob/HEAD/README.zh-CN.md) | [繁體中文](https://github.com/WilliamLi0623/veer/blob/HEAD/README.zh-TW.md) | [日本語](https://github.com/WilliamLi0623/veer/blob/HEAD/README.ja.md) | [한국어](https://github.com/WilliamLi0623/veer/blob/HEAD/README.ko.md)

**veer** is a small Linux daemon written in pure Rust. It measures how latency, loss, and available bandwidth change **in each direction** between your nodes, computes paths locally at each headend, and installs them into the Linux kernel's native Segment Routing data plane (SRv6 or SR-MPLS).

No PTP or GPS clocks. No SDN controller. No DPDK. Ships as two static `musl` binaries: `veerd` (`~3.11 MiB` `x86_64` / `~2.46 MiB` `aarch64`) and `veerctl` (`~1.72 MiB` `x86_64` / `~1.42 MiB` `aarch64`), with compatibility symlinks (`te-agent`, `te-probe`, `te-ebpf-ctl`, `te-rca`).
