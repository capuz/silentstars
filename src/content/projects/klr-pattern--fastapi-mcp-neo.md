---
repo: "KLR-Pattern/fastapi-mcp-neo"
name: "fastapi-mcp-neo"
description: "Transform your FastAPI routes to agent-friendly, context-efficient MCP"
readmeQualityOk: true
url: "https://github.com/KLR-Pattern/fastapi-mcp-neo"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["ai", "authorization", "fastapi", "llm", "mcp", "mcp-server", "graphql"]
stars: 7
forks: 0
openIssues: 12
closedIssues: 4
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-03T02:47:33Z"
lastCommitAt: "2026-12-30T11:07:08Z"
lastReleaseAt: "2026-10-25T13:10:32Z"
status: "thriving"
tags: ["solo_builder", "release_machine", "under_pressure"]
healthScore: 80
undervaluedScore: 49
maintainers: ["allmonday"]
openGraphImageUrl: "https://opengraph.githubassets.com/953eda0246fe74ef23311b7ba3dba1cdf05c413a8b84d1f61f7cf44718a61c04/KLR-Pattern/fastapi-mcp-neo"
---

# fastapi-mcp-neo

The **agent access layer for FastAPI** — agents call one `graphql_query`
tool with full composition and per-caller credentials, instead of one tool
per endpoint. The GraphQL layer + MCP server are derived from your existing
app: zero decorators, zero model changes.

```python
from fastapi import FastAPI
from fastapi_mcp_neo import FastAPIMCP

app = FastAPI()

# ... your existing routes ...

mcp = FastAPIMCP(
    app,
    name="my-app",
    mode="graphql",  # or "progressive" / "tools" — the three shapes below
)
mcp.run()  # HTTP MCP server: get_schema + graphql_query + graphql_mutation
```

**Three modes, one engine** — pick how agents talk to your app
([full comparison](#modes)):
