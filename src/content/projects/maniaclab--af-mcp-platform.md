---
repo: "maniaclab/af-mcp-platform"
name: "af-mcp-platform"
description: "AF MCP Platform — credential-brokered MCP gateway for the UChicago ATLAS Analysis Facility"
readmeQualityOk: true
url: "https://github.com/maniaclab/af-mcp-platform"
homepage: "http://maniaclab.uchicago.edu/af-mcp-platform/"
language: "JavaScript"
languages: ["JavaScript", "Python"]
languagePcts: [56, 33]
stars: 6
forks: 2
openIssues: 15
closedIssues: 130
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-06-20T18:12:33Z"
lastCommitAt: "2026-12-01T09:07:37Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 62
maintainers: ["kratsg"]
openGraphImageUrl: "https://opengraph.githubassets.com/76dea4675cf96b2373106b995ee2c5f6bbbdddf0a29d71e2e796f3a9edf9e69f/maniaclab/af-mcp-platform"
---

# AF MCP Platform

The AF MCP Platform is a credential-brokered [Model Context Protocol](https://modelcontextprotocol.io/) gateway that any ATLAS analysis facility can deploy: it authenticates callers against the facility's Keycloak, brokers per-user credentials to downstream systems (Rucio, PanDA, AMI, ATLAS GitLab, Jupyter, HTCondor, and more), and aggregates all registered MCP backends behind one URL. LLM clients never hold raw x509/IAM credentials — the broker is the strategic platform boundary, and the broker authorizes every tool invocation before it reaches any backend and writes an audit record for each one: a denied call when it is denied, an allowed call after the backend call returns.
