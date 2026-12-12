---
repo: "hunter-heidenreich/academic-tools-mcp"
name: "academic-tools-mcp"
description: "MCP server giving LLM agents lean, identifier-routed tools to look up, read, and cross-reference academic papers across 9 providers (OpenAlex, arXiv, bioRxiv, ACL Anthology, Crossref, OpenCitations, Papers with Code, Europe PMC, Wikipedia)."
readmeQualityOk: true
url: "https://github.com/hunter-heidenreich/academic-tools-mcp"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["academic-research", "ai-agents", "arxiv", "bibtex", "biorxiv", "crossref", "fastmcp", "llm", "llm-tools", "mcp"]
stars: 6
forks: 0
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 4
createdAt: "2026-04-05T12:28:26Z"
lastCommitAt: "2026-12-12T18:55:35Z"
lastReleaseAt: "2026-12-07T05:02:11Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 85
undervaluedScore: 62
maintainers: ["hunter-heidenreich"]
openGraphImageUrl: "https://opengraph.githubassets.com/2c510ef991d2e7853ba2ba91b34793faf263b2b261e1b6d1548d928201fa6a06/hunter-heidenreich/academic-tools-mcp"
---

# academic-tools-mcp

An [MCP](https://modelcontextprotocol.io/) server that gives LLM agents lean, focused tools for working with academic papers. Built on [FastMCP](https://github.com/jlowin/fastmcp).

Look up paper metadata, authors, abstracts, citations, and BibTeX entries. Download and read full papers section-by-section (with fast HTML/JATS paths for arXiv, bioRxiv, and Europe PMC). Explore reference and citation graphs. Find code, benchmark results, and leaderboards on Papers with Code. Cross-reference with Wikipedia.

**Contents:** [Quickstart](#quickstart) · [Data Sources](#data-sources) · [Tools](#tools) · [Configuration](#configuration) · [PDF Pipeline](#pdf-pipeline) · [Caching](#caching) · [Known upstream limitations](#known-upstream-limitations) · [Development](#development) · [Architecture](#architecture)

---

## Quickstart

Requires Python 3.11+ and [uv](https://docs.astral.sh/uv/). No API keys are required to get started.

```bash
git clone https://github.com/hunter-heidenreich/academic-tools-mcp.git
cd academic-tools-mcp
uv sync
cp .env.example .env   # optional — unlocks higher rate limits & PDF converter settings
```
