---
repo: "LIghtJUNction/ssmcp"
name: "ssmcp"
description: "Self-hosted MCP gateway and CLI for mounting MCP servers under URL prefixes and forwarding authenticated requests over HTTPS."
readmeQualityOk: true
url: "https://github.com/LIghtJUNction/ssmcp"
homepage: "https://ssmcp.lmm.best"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [54, 25]
topics: ["agent", "mcp", "cli", "mcp-gateway", "mcp-server", "model-context-protocol", "rust", "self-hosted"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 7
recentReleases: 10
createdAt: "2026-11-15T16:48:47Z"
lastCommitAt: "2026-12-06T12:27:32Z"
lastReleaseAt: "2026-11-24T16:57:34Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 64
maintainers: ["github-actions[bot]", "LIghtJUNction"]
openGraphImageUrl: "https://opengraph.githubassets.com/50fc3a7d269bf16a24a0b7355e24077bc3a01ecabb07c20464119c8f2f7b4520/LIghtJUNction/ssmcp"
---

# SSMCP

SSMCP mounts and forwards MCP services. It ships two independent commands.

- `ssmcp` reads local resources and publishes them directly to the selected host over HTTPS.
- `ssmcpd` runs on the receiving host, where it verifies bearer tokens and forwards requests to mounted MCP endpoints.

**Meter** is the separate account and billing project. It provides GitHub sign-in and OAuth authorization for the deployment described here; commercial deployments also use it for Waffo orders and traffic quotas. [Receiver and OAuth deployment](https://github.com/LIghtJUNction/ssmcp/blob/HEAD/docs/commercial.md)

English · [简体中文](https://github.com/LIghtJUNction/ssmcp/blob/HEAD/README.zh-CN.md)

**Want your AI to control Codex or Claude Code on your own computer?** Use [p2mcp](https://github.com/LIghtJUNction/p2mcp) with SSMCP. Launch your local harness with `p2mcp wrap codex` or `p2mcp wrap claude`, then connect your AI through SSMCP.

## Install the client

Linux and macOS:

```sh
curl -fsSL https://github.com/LIghtJUNction/ssmcp/releases/latest/download/install.sh | sh
export PATH="$HOME/.local/bin:$PATH"
ssmcp --version
```

Windows PowerShell:
