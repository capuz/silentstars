---
repo: "call518/MCP-OpenStack-Ops"
name: "MCP-OpenStack-Ops"
description: "100+ OpenStack tools for AI agents via MCP: compute, network, storage, identity, Heat, Octavia load balancing and Gnocchi telemetry. Read-only and project-scoped by default. Works with Claude Desktop (.mcpb), Open WebUI and any MCP client. Available on PyPI and Docker Hub."
readmeQualityOk: true
url: "https://github.com/call518/MCP-OpenStack-Ops"
homepage: "https://deepwiki.com/call518/MCP-OpenStack-Ops"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["ai", "ai-assistant", "cloud-monitoring", "fastmcp", "llm", "mcp", "mcp-server", "monitoring", "openstack", "openstack-monitoring"]
stars: 53
forks: 24
openIssues: 0
closedIssues: 5
watchers: 2
contributors: 5
recentReleases: 8
createdAt: "2025-09-16T03:44:20Z"
lastCommitAt: "2026-12-04T19:55:14Z"
lastReleaseAt: "2026-11-03T07:15:38Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 99
undervaluedScore: 66
maintainers: ["call518", "dependabot[bot]", "simonweng"]
openGraphImageUrl: "https://opengraph.githubassets.com/bc43542cbd50c122f36a61205eb7c8fae7ad86e0832d410497899b79f30b7b0f/call518/MCP-OpenStack-Ops"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/call518"]
discussionCount: 0
---

**English** | [Korean](https://github.com/call518/MCP-OpenStack-Ops/blob/HEAD/README.ko.md)

# MCP-OpenStack-Ops

> **MCP OpenStack Operations Server**: A comprehensive MCP (Model Context Protocol) server providing OpenStack project management and monitoring capabilities with built-in safety controls and single-project scope.

---

## What is MCP-OpenStack-Ops?

MCP-OpenStack-Ops lets an AI assistant such as Claude or a model in OpenWebUI
inspect and operate an OpenStack project in plain language. It is an
[MCP](https://modelcontextprotocol.io/) server that turns requests like "which
instances are stopped?" into OpenStack API calls and returns the results.

- **Read-only by default**: tools that create, change or delete resources are
  not even registered unless you enable them.
- **One project at a time**: each server works inside one OpenStack project and
  checks resource ownership.
- **Broad coverage**: 128 tools (72 read-only, 56 management) for Nova,
  Neutron, Cinder, Glance, Keystone, Heat, Octavia, Barbican, and Gnocchi/Aodh
  telemetry.

For an AI-generated walkthrough of the code, see
