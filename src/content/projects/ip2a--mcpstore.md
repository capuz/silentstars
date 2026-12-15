---
repo: "ip2a/mcpstore"
name: "mcpstore"
description: "MCP Is All You Need"
readmeQualityOk: true
url: "https://github.com/ip2a/mcpstore"
homepage: "https://ip2a.github.io/mcpstore"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [61, 21]
topics: ["mcp", "mcpstore", "rust"]
stars: 472
forks: 38
openIssues: 11
closedIssues: 6
watchers: 9
contributors: 5
recentReleases: 0
createdAt: "2025-06-10T16:06:23Z"
lastCommitAt: "2026-12-15T10:03:06Z"
lastReleaseAt: "2026-08-24T07:07:43Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 75
undervaluedScore: 21
maintainers: ["ip2a", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/b933ea668b95bd5faccdb33d7ed921ee41c7774aadc5b3851f66e553ed7b2adf/ip2a/mcpstore"
discussionCount: 3
---

## Why mcpstore

mcpstore is built with Rust for high performance and low overhead. Its architecture mirrors Kubernetes-style control plane / data plane: the control plane handles orchestration, while the data plane focuses on invocation. On resource-constrained hosts you can attach only the data plane and call already-shared MCP services with zero local maintenance. SDKs are available for embedding into applications and Agents.

## Quick Start

```bash
npm install -g ip2a@mcpstore
```

or

```bash
curl -fsSL https://raw.githubusercontent.com/ip2a/mcpstore/main/install.sh | bash
```

Prefer code integration? → [Use via SDK](#sdk-usage)

## CLI Usage

Manage MCP services and runtime state from the CLI. See Quick Start above for installation.

Add, connect, restart, or remove a service:

```bash
mcpstore add wiki https://example.com/mcp
mcpstore list
mcpstore connect wiki
mcpstore remove wiki
```

Inspect local config, or open the Web UI:

```bash
mcpstore config show
mcpstore web
```

Expose an HTTP API:

```bash
mcpstore api --host 127.0.0.1 --port 1820
```

Start a gateway mount, then publish a scope as a directory of executable tools for an agent to run with pipes:
