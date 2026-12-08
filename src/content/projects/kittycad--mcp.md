---
repo: "KittyCAD/mcp"
name: "mcp"
description: "An MCP server housing various Zoo built utilities"
readmeQualityOk: true
url: "https://github.com/KittyCAD/mcp"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 12
forks: 1
openIssues: 6
closedIssues: 31
watchers: 1
contributors: 13
recentReleases: 0
createdAt: "2025-09-02T14:47:24Z"
lastCommitAt: "2026-12-07T14:43:15Z"
lastReleaseAt: "2025-10-23T17:36:44Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 95
undervaluedScore: 69
maintainers: ["dependabot[bot]", "r-barton", "jessfraz"]
openGraphImageUrl: "https://opengraph.githubassets.com/0731c10ab062887a0bcd43ef48af5ef26f17d64fe184a390079a06f3f4d20e5f/KittyCAD/mcp"
---

# Zoo Model Context Protocol (MCP) Server

An [MCP server](https://modelcontextprotocol.io/docs/getting-started/intro) housing various Zoo built utilities

## Prerequisites

A Zoo account. Run `uvx zoo-mcp auth login` once before starting the server.
The command opens your browser and prints a verification URL and code.
The server reuses your saved login; public tools also work without login.

You can also use an [API key](https://zoo.dev/account):
```bash
export ZOO_API_TOKEN="your_api_key_here"
```

## Installation

1. [Ensure uv has been installed](https://docs.astral.sh/uv/getting-started/installation/)

2. [Create a uv environment](https://docs.astral.sh/uv/pip/environments/)
    ```bash
    uv venv
    ```

3. [Activate your uv environment (Optional)](https://docs.astral.sh/uv/pip/environments/#using-a-virtual-environment)

4. Install the package from GitHub
    ```bash
    uv pip install git+ssh://git@github.com/KittyCAD/mcp.git
    ```

## Running the Server

The server can be started by using [uvx](https://docs.astral.sh/uv/guides/tools/#running-tools)
```bash
uvx zoo-mcp
```
