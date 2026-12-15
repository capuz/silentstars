---
repo: "dspace-group/ConfigurationDeskBusManagerMCP"
name: "ConfigurationDeskBusManagerMCP"
description: "MCP server for controlling dSPACE ConfigurationDesk and dSPACE BusManager."
readmeQualityOk: true
url: "https://github.com/dspace-group/ConfigurationDeskBusManagerMCP"
language: "Python"
languages: ["Python"]
languagePcts: [98]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 4
contributors: 17
recentReleases: 1
createdAt: "2026-07-29T14:36:32Z"
lastCommitAt: "2026-12-15T10:01:44Z"
lastReleaseAt: "2026-12-11T10:23:10Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 88
undervaluedScore: 45
maintainers: ["imdshr", "dependabot[bot]", "adokodS"]
openGraphImageUrl: "https://opengraph.githubassets.com/e16c2e907d284f4942381d3d01bb5f7e56a87adac68438b3fce00d07d617e932/dspace-group/ConfigurationDeskBusManagerMCP"
---

# ConfigurationDesk MCP Server

This MCP server automates dSPACE ConfigurationDesk and Bus Manager via their COM automation interfaces. It provides project, application, hardware, bus-configuration, communication-matrix, and build automation through **83 tools**, 11 resources, and 15 prompts.

ConfigurationDesk and Bus Manager are useful partners for AI-driven real-time application configuration: a AI agent can create and adapt a configuration, while the dSPACE tools provide the domain operations, COM automation, and build integration on a local Windows machine.

## Prerequisites

- **64-bit Windows 10/11** (COM automation requires Windows)
- [**uv**](https://docs.astral.sh/uv/), the Python package and project manager used to create the environment, install dependencies, and run the server from this checkout
- [**dSPACE ConfigurationDesk**](https://www.dspace.com/en/pub/home/products/sw/impsw/configurationdesk.cfm)installed with a valid license and registered for COM automation when using COM tools
- An MCP client, for example, VS Code, Cursor, Claude Code, or Claude Desktop
