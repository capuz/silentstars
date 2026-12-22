---
repo: "iarsystems/cspy-mcp"
name: "cspy-mcp"
description: "MCP Connector to use with IAR C-SPY Debugger"
readmeQualityOk: true
url: "https://github.com/iarsystems/cspy-mcp"
language: "Python"
languages: ["Python"]
languagePcts: [96]
topics: ["mcp", "mcp-protocol", "mcp-server", "mcp-servers"]
stars: 13
forks: 6
openIssues: 0
closedIssues: 2
watchers: 2
contributors: 5
recentReleases: 2
createdAt: "2026-09-01T14:38:40Z"
lastCommitAt: "2026-12-22T12:45:14Z"
lastReleaseAt: "2026-12-21T14:02:35Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 95
undervaluedScore: 58
maintainers: ["bjorniuppsala", "RobinKastberg", "HampusAdolfsson"]
openGraphImageUrl: "https://opengraph.githubassets.com/4cf0ac209050fbd56e152066f02e21302d66ce8e8637117b37c9895d3b595f79/iarsystems/cspy-mcp"
---

# cspy-mcp: MCP server for IAR C-SPY

An [MCP](https://modelcontextprotocol.io) server, `iar-cspy-mcp`, that exposes
the IAR C-SPY debugger, and the Embedded Workbench project and option
services, to AI assistants (Claude Code, Claude Desktop, VS Code Copilot, ...)
as tools. It drives the ide or headless tools, on a simulator or
real hardware.

The server builds on [`iar-cspy`](https://github.com/iarsystems/cspy-py)
Python API. For scripts and pytest hardware-in-the-loop tests, use that API
directly.

Normally your MCP client starts the server for you; see below.

Licensed under the [MIT License](https://github.com/iarsystems/cspy-mcp/blob/HEAD/LICENSE).

## Getting started

Install the server (it brings the `iar-cspy` API along) and point it at your
IAR installation, the directory with `common/bin` under it:

```sh
pip install "iar-cspy-mcp @ git+https://github.com/iarsystems/cspy-mcp"
iar-cspy-mcp --iar-path /opt/iar/ewarm       # or: python -m iar_cspy_mcp
```
