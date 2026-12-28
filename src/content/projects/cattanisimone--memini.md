---
repo: "cattanisimone/memini"
name: "memini"
description: "A self-hosted second brain that turns your digital life into structured, connected knowledge. Built for AI agents, powered by your data, under your control."
readmeQualityOk: true
url: "https://github.com/cattanisimone/memini"
homepage: "https://memini.simone3-cattani.chatgpt.site/"
language: "Python"
languages: ["Python"]
languagePcts: [75]
topics: ["ai-agents", "ai-memory", "knowledge-graph", "llm", "mcp", "personal-ai", "personal-knowledge-management", "second-brain", "self-hosted"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 3
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-12-13T08:58:56Z"
lastCommitAt: "2026-12-28T14:31:53Z"
lastReleaseAt: "2026-12-22T11:39:37Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 65
maintainers: ["cattanisimone"]
openGraphImageUrl: "https://opengraph.githubassets.com/85e665e919dd8d52f5260f354a70e35319967e1e4a66694b65a787d79fd0dd5e/cattanisimone/memini"
---

Memini gives your AI assistants a shared, private Markdown wiki. Save a note in one assistant and ask about it in another. Every cited answer takes you back to a Git revision and the evidence behind it.

[Get started](#get-started) · [CLI](https://github.com/cattanisimone/memini/blob/HEAD/docs/cli.md) · [Architecture](#architecture) · [Retrieval](#retrieval) · [Ideas](#ideas) · [Run a first test](#try-a-single-pipeline-test) · [Deployment](https://github.com/cattanisimone/memini/blob/HEAD/docs/deployment.md) · [Release builds](https://github.com/cattanisimone/memini/blob/HEAD/docs/releases.md) · [MCP](https://github.com/cattanisimone/memini/blob/HEAD/mcp/README.md) · [Security](https://github.com/cattanisimone/memini/blob/HEAD/SECURITY.md)

## Get started

The `memini` command comes from [memini-workbench on PyPI](https://pypi.org/project/memini-workbench/). Try it with [uv](https://docs.astral.sh/uv/) and Git. The first run downloads the package and dependencies. The demo uses a fictional note and runs offline.

```sh
uvx --python 3.12 --from memini-workbench memini demo
```

**Want to keep your notes?** Choose where they live. Both options run Dreamer on your computer.
