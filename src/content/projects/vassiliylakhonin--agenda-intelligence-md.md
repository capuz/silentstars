---
repo: "vassiliylakhonin/agenda-intelligence-md"
name: "agenda-intelligence-md"
description: "Open-source citation checker for AI and RAG answers. Flags missing citations, altered quotes, and numbers not backed by the supplied sources. Python, CLI, and MCP."
readmeQualityOk: true
url: "https://github.com/vassiliylakhonin/agenda-intelligence-md"
homepage: "https://output-verification.agendamcp.dpdns.org/#one-claim-review"
language: "JavaScript"
languages: ["JavaScript", "Python"]
languagePcts: [57, 28]
topics: ["ai-agents", "mcp-server", "evidence-validation", "llm-evaluation", "python", "source-grounding", "human-in-the-loop", "model-context-protocol", "document-processing", "ci-cd"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-04-29T10:15:45Z"
lastCommitAt: "2026-12-16T16:47:28Z"
lastReleaseAt: "2026-05-06T06:52:57Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 63
maintainers: ["vassiliylakhonin", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/40aba83aebd691d8273b7587dcd3299c0463b956d962614409c26110a5cd8066/vassiliylakhonin/agenda-intelligence-md"
discussionCount: 1
---

# Agenda Intelligence MD

**Catch broken citations, altered quotes, and unsupported numbers in AI output.**

[**Try the one-claim evidence check**](https://output-verification.agendamcp.dpdns.org/?utm_source=github&utm_medium=referral&utm_campaign=mcp_catalog_readme#one-claim-review) · [**Run locally**](#first-run) · [**Read the Aktau case**](https://agendamcp.dpdns.org/research/aktau-port-financing)

Give it claims and the source excerpts behind them. It flags unresolved references, quotes that don't appear in the source, and numbers the supplied text doesn't support.

> **Fictional example:** A source says **120 documents**. The AI answer says **900**. The checker flags `900` and returns `source_review_required`. It checks the supplied evidence, not whether the source itself is true.

**Core checks run locally. No model API key, account, or network needed after installation.**

## See the problem it catches

Two more ways an AI answer can misrepresent its sources:
