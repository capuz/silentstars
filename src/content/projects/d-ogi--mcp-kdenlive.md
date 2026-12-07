---
repo: "D-Ogi/mcp-kdenlive"
name: "mcp-kdenlive"
description: "MCP server for Kdenlive — wraps kdenlive-api for Claude Code and other LLM agents"
readmeQualityOk: true
url: "https://github.com/D-Ogi/mcp-kdenlive"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 51
forks: 6
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-01-30T23:27:09Z"
lastCommitAt: "2026-12-07T11:32:10Z"
status: "thriving"
tags: []
healthScore: 60
undervaluedScore: 13
maintainers: ["D-Ogi"]
openGraphImageUrl: "https://opengraph.githubassets.com/2876b1005434f6fc5ea3b88e9d98f999a1f2985dcf6e2e51dffb99c4e766f91b/D-Ogi/mcp-kdenlive"
---

# mcp-kdenlive

MCP server for Kdenlive — wraps [kdenlive-api](https://github.com/D-Ogi/kdenlive-api) for Claude Code and other LLM agents.

Gives an AI agent full NLE control over a running Kdenlive instance via D-Bus: import media, build timelines, add transitions, markers, effects, and render.

## Quick start

Add to your `.mcp.json`:

```json
{
  "mcpServers": {
    "kdenlive": {
      "command": "python",
      "args": ["-m", "mcp_kdenlive"]
    }
  }
}
```

## Requirements

- Python 3.10+
- [kdenlive-api](https://github.com/D-Ogi/kdenlive-api)
- [MCP SDK](https://pypi.org/project/mcp/) (`mcp>=1.0.0`)
- Running [patched Kdenlive](https://github.com/D-Ogi/kdenlive) with D-Bus scripting API

```bash
pip install -r requirements.txt
```
