---
repo: "u9401066/medical-calc-mcp"
name: "medical-calc-mcp"
description: "🏥 MCP Server with 121 validated medical calculators for AI agents. DDD architecture, evidence-based formulas with PMID citations. Supports Claude, GPT, and other LLM integrations."
readmeQualityOk: true
url: "https://github.com/u9401066/medical-calc-mcp"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["clinical-calculations", "ddd", "evidence-based-medicine", "healthcare", "mcp", "mcp-server", "medical", "python", "clinical-decision-support", "healthcare-ai"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2025-11-30T06:47:53Z"
lastCommitAt: "2026-12-19T09:34:36Z"
lastReleaseAt: "2026-01-06T04:51:13Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 99
undervaluedScore: 53
maintainers: ["u9401066", "kmuhaa"]
openGraphImageUrl: "https://opengraph.githubassets.com/cbd47aa8b280f027fbd8d29b152e8036bd8fe8bb52fa88fb2e070671061a451c/u9401066/medical-calc-mcp"
---

# MedicalCalc

[引用方式 · Cite this software](https://github.com/u9401066/medical-calc-mcp/blob/HEAD/CITING.md) · [BibTeX](https://github.com/u9401066/medical-calc-mcp/blob/HEAD/CITATION.bib)

[Agent contract](https://github.com/u9401066/medical-calc-mcp/blob/HEAD/agent-contract.json) · [Cardiac output from beat volumes or signed flow](https://github.com/u9401066/medical-calc-mcp/blob/HEAD/docs/cardiac-output-window.md) · [Phoenix Sepsis Score and Phoenix-8](https://github.com/u9401066/medical-calc-mcp/blob/HEAD/docs/phoenix-sepsis.md)

[Project responsibilities and dependencies (繁體中文)](https://github.com/u9401066/medical-calc-mcp/blob/HEAD/docs/responsibilities.md)

A DDD-architected medical calculator service providing clinical scoring tools for AI Agent integration via MCP (Model Context Protocol).

[繁體中文版 (Traditional Chinese)](https://github.com/u9401066/medical-calc-mcp/blob/HEAD/README.zh-TW.md)

---

## Architecture and workflow

**One calculation across two interfaces**

```mermaid
flowchart LR
    N1["MCP client"] --> N2["Calculator registry"]
    N3["REST request"] --> N2
    N2 --> N4["Domain calculator"] --> N5["Result and units"]
```

**Before interpreting a score**
