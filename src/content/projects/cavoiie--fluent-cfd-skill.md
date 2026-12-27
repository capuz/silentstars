---
repo: "cavoiie/fluent-cfd-skill"
name: "fluent-cfd-skill"
description: "A skill for Ansys Fluent and PyFluent CFD workflows."
readmeQualityOk: true
url: "https://github.com/cavoiie/fluent-cfd-skill"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["ansys-fluent", "cfd", "codex-skill", "mcp", "pyfluent", "simulation", "workflow"]
stars: 113
forks: 10
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-06-01T08:52:52Z"
lastCommitAt: "2026-12-27T15:42:04Z"
lastReleaseAt: "2026-12-27T15:33:57Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 55
undervaluedScore: 12
maintainers: ["cavoiie"]
openGraphImageUrl: "https://opengraph.githubassets.com/1ab491479795960b78db3eb8405f4d62e6be6b7c9fda8bca285c5b979c672947/cavoiie/fluent-cfd-skill"
---

# Fluent CFD Skill

English | [简体中文](https://github.com/cavoiie/fluent-cfd-skill/blob/HEAD/README.zh-CN.md)

A skill for Ansys Fluent, PyFluent, and CFD simulation workflows.

This repository packages a research-oriented workflow skill for working with Fluent cases, solver setup, convergence diagnosis, and PyFluent MCP automation. It is designed as a judgment layer for agents: it does not replace the Fluent manuals, and it does not bundle a Fluent runtime.

## Highlights

- Fluent workflow discipline from problem framing to validation.
- PyFluent MCP tool-use guidance for safe, auditable Fluent automation.
- Convergence checks that combine residuals, monitors, conservation, and physical plausibility.
- Practical references for solver choice, boundary conditions, turbulence, numerics, validation, and error recovery.
- Conservative defaults for research use: no arbitrary Python execution unless explicitly enabled in the local MCP server.
