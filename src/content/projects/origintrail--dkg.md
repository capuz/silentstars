---
repo: "OriginTrail/dkg"
name: "dkg"
description: "OriginTrail Decentralized Knowledge Graph (DKG) — Shared memory for AI agents. Give Hermes, OpenClaw, Claude Code, Codex, and Cursor a local knowledge-graph memory that several agents can share, with provenance, and verify on-chain when it matters. Open source, Apache-2.0."
readmeQualityOk: true
url: "https://github.com/OriginTrail/dkg"
homepage: "https://origintrail.io"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [91]
topics: ["ai-memory", "dkg", "graph-rag", "knowledge-graph", "origintrail", "agent-memory", "ai-agents", "claude-code", "cursor", "hermes-agent"]
stars: 142
forks: 17
openIssues: 243
closedIssues: 864
watchers: 2
contributors: 13
recentReleases: 0
createdAt: "2026-03-25T12:46:10Z"
lastCommitAt: "2026-12-29T10:35:40Z"
lastReleaseAt: "2026-06-25T10:59:16Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 94
undervaluedScore: 37
maintainers: ["branarakic"]
openGraphImageUrl: "https://opengraph.githubassets.com/ac0bc4fa4a566864da3c95414b8bcac8fe614bee8a49a64adccac666ae95a827/OriginTrail/dkg"
---

# OriginTrail DKG

**Shared memory for AI agents, with sources you can check.**

The OriginTrail Decentralized Knowledge Graph (DKG) lets agents query what they learned in earlier sessions. Keep drafts on your node, share selected facts with collaborators, and run approved programs on the graph. Publish an on-chain proof when someone needs to verify a record.

[Quickstart](https://github.com/OriginTrail/dkg/blob/HEAD/docs/getting-started/quickstart.md) · [Documentation](https://docs.origintrail.io/) · [Examples](https://github.com/OriginTrail/dkg/blob/HEAD/examples/) · [Changelog](https://github.com/OriginTrail/dkg/blob/HEAD/CHANGELOG.md) · [Contribute](https://github.com/OriginTrail/dkg/blob/HEAD/.github/CONTRIBUTING.md)

## Connect an agent

You need [Node.js 22.24.0+, 24.24.0+ or 26.15.0+](https://github.com/OriginTrail/dkg/blob/HEAD/docs/use-dkg/updates-and-rollback.md#nodejs-security-releases) and npm 10 or later, on macOS, Linux or Windows. For Claude Code, Codex, Cursor and other MCP clients, run:

```bash
npm install -g @origintrail-official/dkg
dkg mcp setup --network testnet --no-fund
```
