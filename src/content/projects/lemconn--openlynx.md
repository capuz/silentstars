---
repo: "lemconn/openlynx"
name: "openlynx"
description: "Self-hosted AI Gateway — connect Claude Code, Codex, Gemini CLI and any SDK to any model provider with protocol translation."
readmeQualityOk: true
url: "https://github.com/lemconn/openlynx"
language: "Rust"
languages: ["Rust"]
languagePcts: [83]
topics: ["ai", "ai-gateway", "ai-proxy", "claude-proxy", "gateway", "gemini-proxy", "llm-gateway", "mcp-gateway", "openai-proxy", "llm-router"]
stars: 200
forks: 35
openIssues: 32
closedIssues: 44
watchers: 0
contributors: 29
recentReleases: 0
createdAt: "2026-02-07T05:47:35Z"
lastCommitAt: "2026-12-14T09:38:46Z"
lastReleaseAt: "2026-04-18T16:16:57Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 87
undervaluedScore: 33
maintainers: ["shuaijinchao", "zanehy"]
openGraphImageUrl: "https://opengraph.githubassets.com/782c0a033de7fa45c84c9fbe45c286137df29a44c0262be8d00883c153168f35/lemconn/openlynx"
---

# OpenLynx

[简体中文](https://github.com/lemconn/openlynx/blob/HEAD/README_CN.md)

OpenLynx is a self-hosted LLM and MCP gateway for developers. One executable serves your model clients and tools on `127.0.0.1:19530`. The embedded SQLite console manages providers, models and client keys and shows model request logs. Configure MCP services in YAML or through the local SQLite management API.

## Start the gateway

| Command | Use it for |
|---|---|
| `openlynx` | Open `http://127.0.0.1:19530/` to enter the local console. Changes are saved in `~/.openlynx/data/openlynx.db` and take effect immediately. |
| `openlynx start` | Run the personal SQLite gateway in the background (`stop`, `status` and `restart` manage it). Logs go to `~/.openlynx/logs/openlynx.log`. |
| `openlynx --config gateway.yaml` | Serve the models and MCP tools declared in a file. Restart to read changes. |
| `openlynx --model deepseek/deepseek-flash` | Try a single model. Set `DEEPSEEK_API_KEY` first. Clients request `deepseek-flash`. |
