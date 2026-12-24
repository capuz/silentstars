---
repo: "spranab/truenas-mcp"
name: "truenas-mcp"
description: "Manage TrueNAS SCALE from an AI agent through 278 actions across 18 categories behind one hierarchical MCP tool — tool schemas cost ~200 tokens of context instead of ~28k, and destructive operations require explicit confirmation."
readmeQualityOk: true
url: "https://github.com/spranab/truenas-mcp"
homepage: "https://www.npmjs.com/package/truenas-mcp"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
topics: ["ai-agents", "claude", "claude-code", "homelab", "mcp", "mcp-server", "model-context-protocol", "nas", "self-hosted", "storage"]
stars: 9
forks: 5
openIssues: 1
closedIssues: 1
watchers: 1
contributors: 3
recentReleases: 2
createdAt: "2026-03-31T16:20:42Z"
lastCommitAt: "2026-12-24T12:33:14Z"
lastReleaseAt: "2026-12-09T04:44:51Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 82
undervaluedScore: 47
maintainers: ["spranab", "wilsonccccc"]
openGraphImageUrl: "https://opengraph.githubassets.com/8c8ae8ba1cf8e7e903b87f74fa6a554d24f1c7ddae2365ebf71ec1c6ad4f24c7/spranab/truenas-mcp"
---

# truenas-mcp

Wiring a NAS into an AI assistant usually means registering one MCP tool per
operation. Cover TrueNAS SCALE properly and that is 50-80 tool schemas — around
28,000 tokens of your context window spent before the model has read a single
word of your question, on every request, whether or not you touch storage.

truenas-mcp covers **278 actions across 18 categories** — the whole TrueNAS
SCALE REST API — behind **one hierarchical tool** that costs about 200 tokens.
The model asks what categories exist, drills into the one it needs, then calls
the action. Destructive operations refuse to run without `confirm: true`.

## Install (60 seconds)

```bash
# No install needed
TRUENAS_URL=https://truenas.local TRUENAS_API_KEY=1-abc123 npx truenas-mcp
```

Claude Code:

```bash
claude mcp add truenas \
  --env TRUENAS_URL=https://truenas.local \
  --env TRUENAS_API_KEY=1-your-api-key-here \
  -- npx -y truenas-mcp
```

Get the API key from the TrueNAS UI: **Settings > API Keys > Add**.

## What it looks like

**You:** "Are my pools healthy, and can you make an NFS share for the media
dataset?"
