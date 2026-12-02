---
repo: "EchterAlsFake/API_Docs"
name: "API_Docs"
description: "Documentations for my projects"
readmeQualityOk: true
url: "https://github.com/EchterAlsFake/API_Docs"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 21
forks: 8
openIssues: 0
closedIssues: 1
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2024-08-13T14:38:28Z"
lastCommitAt: "2026-12-02T09:23:12Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 65
undervaluedScore: 39
maintainers: ["EchterAlsFake"]
openGraphImageUrl: "https://opengraph.githubassets.com/d81aa3068fe5d9c15a091cdf688ceb16c47c88e4c2848b6f4c010ba4ffead164/EchterAlsFake/API_Docs"
---

# Project documentation and public MCP service

This repository contains the sources for [docs.echteralsfake.me](https://docs.echteralsfake.me) and the [public MCP endpoint](https://mcp.echteralsfake.me/mcp). The website serves static HTML. The MCP service answers documentation searches and reads Markdown from [the public corpus](https://github.com/EchterAlsFake/API_Docs/blob/HEAD/docs/mcp-docs). Its [HTTP service](https://github.com/EchterAlsFake/API_Docs/blob/HEAD/mcp_service/app.py) and [catalog implementation](https://github.com/EchterAlsFake/API_Docs/blob/HEAD/mcp_service/catalog.py) show the available tools and how document paths are resolved.

## Build and test

From the repository root, build the website and run its tests with Python 3.14. Start the MCP service with the commands below.

```sh
python3.14 docs/build.py
python3.14 -m unittest discover -s tests
uv sync --project mcp_service --locked --python 3.14
mcp_service/.venv/bin/python -m unittest discover -s mcp_service/tests
mcp_service/.venv/bin/python -m uvicorn mcp_service.app:app --host 127.0.0.1 --port 8002 --no-access-log
```
