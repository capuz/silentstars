---
repo: "maniaclab/af-mcp-platform"
name: "af-mcp-platform"
description: "AF MCP Platform — credential-brokered MCP gateway for the UChicago ATLAS Analysis Facility"
readmeQualityOk: true
url: "https://github.com/maniaclab/af-mcp-platform"
homepage: "http://maniaclab.uchicago.edu/af-mcp-platform/"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [51, 33]
stars: 6
forks: 2
openIssues: 9
closedIssues: 194
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-06-20T18:12:33Z"
lastCommitAt: "2026-12-13T19:19:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 63
maintainers: ["kratsg"]
openGraphImageUrl: "https://opengraph.githubassets.com/0bcf786dd0f91914bcd1c1e8ed71be05c3b700c045ea4c76808fa29d7433ace5/maniaclab/af-mcp-platform"
---

# AF MCP Platform

The AF MCP Platform lets researchers at an analysis facility (AF) use the
facility's services from a large language model (LLM) client, such as Claude,
without giving the client their credentials. It is a credential-brokered
[Model Context Protocol](https://modelcontextprotocol.io/) (MCP) gateway that
any facility running Keycloak, an open-source sign-in service, can deploy in
front of its backend MCP servers. A user points one MCP client at one
endpoint. The gateway signs the user in through the facility's Keycloak,
checks every tool call, writes one audit record per call, and supplies each
backend the credential it needs for that user.
