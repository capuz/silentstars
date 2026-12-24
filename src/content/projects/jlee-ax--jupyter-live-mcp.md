---
repo: "jlee-ax/jupyter-live-mcp"
name: "jupyter-live-mcp"
description: "Environment-selectable Jupyter Live MCP: choose Python before starting JupyterLab and notebook execution."
readmeQualityOk: true
url: "https://github.com/jlee-ax/jupyter-live-mcp"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 6
forks: 3
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-10-10T02:05:39Z"
lastCommitAt: "2026-12-24T10:49:00Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 52
maintainers: ["jlee-ax", "grace-maintainer[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/2cfb0ff216def55e1afcedaa22ad1a4e4e936f69df5157708285dcc7d66f6c40/jlee-ax/jupyter-live-mcp"
---

# Jupyter Live MCP

[English](https://github.com/jlee-ax/jupyter-live-mcp/blob/HEAD/README.md) | [한국어](https://github.com/jlee-ax/jupyter-live-mcp/blob/HEAD/README.ko.md)

An MCP server that runs JupyterLab and notebook kernels in a user-selected Python environment and provides Codex with tools to read, edit, and execute notebooks.

Use the Codex app for notebook operations and its in-app browser to view JupyterLab.

## Installation

Requires Python 3.11 or later, `uv`, the Codex app, and the `codex` CLI for MCP registration.

```sh
uv tool install git+https://github.com/jlee-ax/jupyter-live-mcp@main
codex mcp add jupyterLive -- jupyter-live-mcp serve
```
