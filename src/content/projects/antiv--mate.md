---
repo: "antiv/mate"
name: "mate"
description: "Production-ready multi-agent orchestration engine built on Google ADK. Database-driven agent config, 50+ LLM providers, MCP protocol, persistent memory, web dashboard, RBAC."
readmeQualityOk: true
url: "https://github.com/antiv/mate"
homepage: "https://antonijevic.rs/mate"
language: "Python"
languages: ["Python"]
languagePcts: [74]
topics: ["agent-orchestration", "ai-agents", "dashboard", "fastapi", "google-adk", "litellm", "llm", "mcp", "multi-agent", "ollama"]
stars: 113
forks: 27
openIssues: 4
closedIssues: 102
watchers: 0
contributors: 23
recentReleases: 7
createdAt: "2026-02-27T21:02:40Z"
lastCommitAt: "2026-12-07T10:06:15Z"
lastReleaseAt: "2026-10-17T16:00:49Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "release_machine", "community_hub"]
healthScore: 99
undervaluedScore: 47
maintainers: ["antiv", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1168827824/dd30b908-77ca-4cd9-bdf3-59f23f4c65e7"
discussionCount: 21
---

# MATE — The Command Center for AI Agents

**Change the prompt, the model or who may use an agent from a dashboard — no code change, no redeploy.**<br>
Self-hosted, on Google ADK or LangGraph, with any of 50+ LLM providers.

[**Live demo**](#try-it-without-installing-anything) · [**Quick Start**](#quick-start) · [**Docs**](https://github.com/antiv/mate/blob/HEAD/docs/README.md) · [**Changelog**](https://github.com/antiv/mate/blob/HEAD/CHANGELOG.md)

**Run it:**

```bash
export AUTH_PASSWORD=$(openssl rand -hex 16); echo "MATE password: $AUTH_PASSWORD"
docker run -d -p 127.0.0.1:8000:8000 -e AUTH_PASSWORD -e GOOGLE_API_KEY=your-key ghcr.io/antiv/mate:latest
# open http://localhost:8000 and log in as admin with the password printed above
```

`127.0.0.1:` keeps the port on this machine; drop it only behind a reverse proxy with TLS.

(Add `-v mate-data:/app/data -e DB_PATH=data/my_agent_data.db` to keep your agents across restarts — see [Quick Start](#quick-start).)
