---
repo: "ThingsPanel/thingspanel-mcp"
name: "thingspanel-mcp"
description: "This MCP server integrates ThingsPanel IoT platform with AI models like Claude, GPT, and others that support the Model Context Protocol."
readmeQualityOk: true
url: "https://github.com/ThingsPanel/thingspanel-mcp"
language: "Python"
languages: ["Python"]
languagePcts: [98]
stars: 48
forks: 24
openIssues: 1
closedIssues: 0
watchers: 11
contributors: 3
recentReleases: 2
createdAt: "2025-03-12T05:25:58Z"
lastCommitAt: "2026-12-22T12:57:29Z"
lastReleaseAt: "2026-12-22T13:00:50Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 66
undervaluedScore: 40
maintainers: ["zjhong"]
openGraphImageUrl: "https://opengraph.githubassets.com/250df2ca72e29669a255709fe396b60ff4d2ee459331033eade05978f7ca0488/ThingsPanel/thingspanel-mcp"
---

[Optional community tools and tpctl integration](https://github.com/ThingsPanel/thingspanel-mcp/blob/HEAD/docs/community-cli.md) require explicit opt-in for standalone sessions. Managed HTTP keeps the existing tool set.

# ThingsPanel MCP: Encore migration development build

Requires Python 3.10 or newer.

Install with `pipx install thingspanel-mcp==0.3.0`. It registers source-verified Encore tools; the 0.1.11 legacy route tools are not registered by default. See [migration tasks](https://github.com/ThingsPanel/thingspanel-mcp/blob/HEAD/ENCORE_MIGRATION_TASKS.md) for development and test status, and [中文说明](https://github.com/ThingsPanel/thingspanel-mcp/blob/HEAD/README_CN.md) for detailed usage.

```bash
python3 -m pip install -e .
export THINGSPANEL_ENCORE_BASE_URL=https://your-thingspanel-entry
export THINGSPANEL_TOKEN='<user-token>'
thingspanel-mcp --transport stdio
```
