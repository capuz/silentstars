---
repo: "kubescape/node-agent"
name: "node-agent"
description: "Kubescape eBPF agent 🥷🏻"
readmeQualityOk: true
url: "https://github.com/kubescape/node-agent"
homepage: "https://kubescape.io"
language: "Go"
languages: ["Go"]
languagePcts: [96]
topics: ["ebpf", "kubernetes", "kubescape", "security"]
stars: 39
forks: 65
openIssues: 36
closedIssues: 112
watchers: 2
contributors: 65
recentReleases: 0
createdAt: "2023-01-31T06:44:57Z"
lastCommitAt: "2026-12-29T10:25:37Z"
lastReleaseAt: "2023-07-24T10:05:35Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 94
undervaluedScore: 67
maintainers: ["matthyx", "DeathGun44", "gallowforge"]
openGraphImageUrl: "https://opengraph.githubassets.com/5dbdc880d1f6151094cb7ec86fab92e3490d079184207c5e9dbc774414950053/kubescape/node-agent"
---

# NodeAgent

---

**NodeAgent** is a Kubernetes runtime security agent that uses eBPF (extended Berkeley Packet Filter) to detect and prevent threats in real-time. It's a core component of the [Kubescape](https://kubescape.io) security platform, a CNCF incubating project.

NodeAgent monitors container behavior at the kernel level, learns normal application patterns, and alerts on anomalies and known attack techniques—all with minimal performance overhead.

## 🛡️ Why Use NodeAgent?

- **Zero-Config Threat Detection**: Automatically detects command injection, privilege escalation, crypto miners, and more
- **Behavioral Learning**: Learns your application's normal behavior and alerts on anomalies
- **eBPF-Powered**: Kernel-level visibility with minimal performance impact (~1-2% CPU overhead)
- **Image-Based Gadgets**: Modern, portable eBPF programs using [Inspektor Gadget](https://www.inspektor-gadget.io/) image format
- **Cloud-Native**: Built for Kubernetes, integrates with existing security workflows
- **Open Source**: Apache 2.0 licensed, CNCF incubating project
