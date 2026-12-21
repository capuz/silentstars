---
repo: "NatLee/telepy"
name: "telepy"
description: "Self-hosted web console for machines behind NAT and firewalls: one outbound reverse SSH tunnel per device gives you a browser terminal, files, RDP / VNC / RustDesk desktops, a remote browser and the LAN behind it — shared with fine-grained permissions and scriptable through a CLI, REST API and MCP. Rust + Next.js."
readmeQualityOk: true
url: "https://github.com/NatLee/telepy"
language: "TypeScript"
languages: ["TypeScript", "Rust"]
languagePcts: [51, 46]
topics: ["ssh-server", "jumpserver", "audit-log", "cli-tool", "cybersecurity-tools", "mcp-server", "russh", "rust", "ssh-tunnel", "axum"]
stars: 23
forks: 5
openIssues: 3
closedIssues: 42
watchers: 2
contributors: 5
recentReleases: 0
createdAt: "2024-02-18T12:29:25Z"
lastCommitAt: "2026-12-21T14:41:18Z"
lastReleaseAt: "2026-07-07T03:11:29Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 98
undervaluedScore: 63
maintainers: ["NatLee"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/759376315/8133bd03-507a-442b-ab9b-14eef3109263"
fundingLinks: ["KO_FI:https://ko-fi.com/natlee_", "LIBERAPAY:https://liberapay.com/natlee"]
discussionCount: 1
---

Telepy is a self-hosted web console for the machines you can't reach directly: a server behind NAT, the Raspberry Pi at home, an office PC behind a firewall, an OpenWrt router.

Each device dials out one reverse SSH tunnel to your Telepy server. From then on you work on it in the browser: terminal, files, remote desktop, a browser that goes online from the device, and the other machines on its network.

No port forwarding, no VPN, no public IP. The device only needs to reach the internet, which it can clearly already do, judging by how often it downloads updates.
