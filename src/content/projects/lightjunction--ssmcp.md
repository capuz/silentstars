---
repo: "LIghtJUNction/ssmcp"
name: "ssmcp"
description: "Self-hosted MCP gateway and CLI for mounting MCP servers under URL prefixes and forwarding authenticated requests over HTTPS."
readmeQualityOk: true
url: "https://github.com/LIghtJUNction/ssmcp"
homepage: "https://ssmcp.lmm.best"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [57, 31]
topics: ["agent", "mcp", "cli", "mcp-gateway", "mcp-server", "model-context-protocol", "rust", "self-hosted"]
stars: 14
forks: 0
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 7
recentReleases: 10
createdAt: "2026-11-15T16:48:47Z"
lastCommitAt: "2026-12-08T18:00:50Z"
lastReleaseAt: "2026-11-24T16:57:34Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 58
maintainers: ["github-actions[bot]", "LIghtJUNction"]
openGraphImageUrl: "https://opengraph.githubassets.com/08edcaf0c837e6a1be4445c6358f1f5f223750f6e65726480cd351cf841905d3/LIghtJUNction/ssmcp"
---

# SSMCP

[Open or download the 36-second film with sound](https://github.com/LIghtJUNction/ssmcp/releases/download/promo-follow-command-v2/ssmcp-follow-command-v2.mp4) · [Static poster](https://github.com/LIghtJUNction/ssmcp/releases/download/promo-follow-command-v2/ssmcp-follow-command-v2-poster.png) · [Film source](https://github.com/LIghtJUNction/ssmcp/blob/HEAD/docs/promo/follow-command/)

SSMCP mounts and forwards MCP services. It ships two independent commands.

- `ssmcp` reads local resources and publishes them directly to the selected host over HTTPS.
- `ssmcpd` runs on the receiving host, where it verifies bearer tokens and forwards requests to mounted MCP endpoints.

**Meter** is the separate account and billing project. It provides GitHub sign-in and OAuth authorization for the deployment described here; commercial deployments also use it for Waffo orders and traffic quotas. [Receiver and OAuth deployment](https://github.com/LIghtJUNction/ssmcp/blob/HEAD/docs/commercial.md)

English · [简体中文](https://github.com/LIghtJUNction/ssmcp/blob/HEAD/README.zh-CN.md)
