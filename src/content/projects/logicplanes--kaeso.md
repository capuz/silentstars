---
repo: "logicplanes/kaeso"
name: "kaeso"
description: "Kaeso - open-source self-hosted AI gateway in Rust (MIT). One API for OpenAI, Anthropic, Gemini, and local models with hard budgets, fallbacks, SSO, and MCP portal."
readmeQualityOk: true
url: "https://github.com/logicplanes/kaeso"
homepage: "https://kaeso.app"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [61, 33]
topics: ["ai-gateway", "anthropic", "kaeso", "openai", "rust", "self-hosted", "litellm-alternative", "llm-gateway", "llm-proxy", "openai-compatible"]
stars: 92
forks: 6
openIssues: 3
closedIssues: 274
watchers: 1
contributors: 5
recentReleases: 10
createdAt: "2026-10-16T04:45:52Z"
lastCommitAt: "2026-12-13T19:24:53Z"
lastReleaseAt: "2026-10-21T18:03:09Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 40
maintainers: ["dvnold", "devin-ai-integration[bot]", "Ivole32"]
openGraphImageUrl: "https://opengraph.githubassets.com/9201a06cd8b2f03b8babf3e82b0670e3ee0bbaf1429534a6553df2ee44778767/logicplanes/kaeso"
discussionCount: 1
---

## Run

```sh
curl -fsSL https://kaeso.app/install.sh | sh
```

Kaeso starts with PostgreSQL, ClickHouse and Valkey on any Linux server or computer with Docker, then prints the link that creates the first user ([quick start](https://docs.kaeso.app/get-started/quick-start)). Or start it on a platform:

Also on [Railway](https://docs.kaeso.app/self-hosting/platforms/railway), [Fly.io](https://docs.kaeso.app/self-hosting/platforms/fly), [Coolify](https://docs.kaeso.app/self-hosting/platforms/coolify), [Dokploy](https://docs.kaeso.app/self-hosting/platforms/dokploy) and [CapRover](https://docs.kaeso.app/self-hosting/platforms/caprover), and on your own computer with [`kaeso up`](https://docs.kaeso.app/cli/local).

## Call

```python
from openai import OpenAI
client = OpenAI(base_url="https://kaeso.example.com/v1", api_key="sk-kso-…")
print(client.responses.create(model="claude-haiku-5-5", input="Hello").output_text)
```
