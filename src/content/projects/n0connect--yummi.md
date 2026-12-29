---
repo: "n0connect/Yummi"
name: "Yummi"
description: "A privacy-first, fail-closed AI pentest conductor and autonomous Red Team platform"
readmeQualityOk: true
url: "https://github.com/n0connect/Yummi"
language: "Go"
languages: ["Go"]
languagePcts: [65]
topics: ["ai-agent", "autonomous-agents", "cybersecurity", "docker", "golang", "llm", "nftables", "offensive-security", "openrouter", "penetration-testing"]
stars: 14
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-06-28T22:30:08Z"
lastCommitAt: "2026-12-29T18:00:56Z"
lastReleaseAt: "2026-10-14T10:17:09Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 68
undervaluedScore: 40
maintainers: ["n0connect"]
openGraphImageUrl: "https://opengraph.githubassets.com/d1dd8e754ccf274a4abc89dc7dce009cdc9e14883b8a29de57f135e92e96dc9c/n0connect/Yummi"
---

Yummi translates natural language into security workflows with recorded tool evidence while enforcing strict operator authority and fail-closed network control. An autonomous agent drives a hardened Kali Linux workbench equipped with sandbox-resident MCP tools, declarative offensive skills, and specialist sub-agents, while an independent Rust gateway enforces packet-level policy outside the model's reach.

---

## Key Capabilities

### Security Boundary & Traffic Governance
- **Fail-Closed Rust Gateway** — Packet filtering is enforced by an independent Rust daemon (`yummi-gateway`) via Linux kernel `nftables` rules. Startup installs `block_all`. If the daemon terminates, its last installed rules persist; a crash does not automatically replace a previously allowed mode with lockdown. The AI agent never manages firewall rules.
