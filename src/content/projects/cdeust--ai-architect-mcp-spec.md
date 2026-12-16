---
repo: "cdeust/ai-architect-mcp-spec"
name: "ai-architect-mcp-spec"
description: "Cross-platform PRD verifier for Codex, Gemini CLI, Claude Code, CI, and other MCP hosts. Deterministic Hard Output Rules, cross-section traceability, and a full 9-file PRD pipeline with calibrated multi-judge consensus where the host supports orchestration. 17 MCP tools · 1,503 tests."
readmeQualityOk: true
url: "https://github.com/cdeust/ai-architect-mcp-spec"
homepage: "https://ai-architect.tools"
language: "JavaScript"
languages: ["JavaScript", "TypeScript"]
languagePcts: [49, 47]
topics: ["ai-architect", "claude-code", "llm-tools", "mcp", "mcp-server", "multi-judge", "prd", "product-requirements", "typescript", "validation"]
stars: 8
forks: 1
openIssues: 1
closedIssues: 26
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-04-12T22:52:48Z"
lastCommitAt: "2026-12-16T01:13:48Z"
lastReleaseAt: "2026-11-11T12:37:18Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 67
maintainers: ["cdeust", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/223fd8e95309645d160eeead1c3eb09ffa71d87c8f33f77d04b491d4969443db/cdeust/ai-architect-mcp-spec"
---

# AI Architect MCP Spec

Check requirements, acceptance criteria and test traceability before a specification becomes code. AI Architect MCP Spec is a local MCP server with a deterministic verifier and a host-driven PRD workflow. You can run the verifier on an existing document or use the full profile to generate and verify a PRD.

## What works today

| Capability | Behavior | Evidence |
| --- | --- | --- |
| Portable verifier | `validate_prd_section` checks one Markdown section. `validate_prd_document` adds cross-section checks for requirement IDs, acceptance criteria and test links. | [MCP handlers](https://github.com/cdeust/ai-architect-mcp-spec/blob/HEAD/packages/mcp-server/src/index.ts) · [Portable runtime smoke test](https://github.com/cdeust/ai-architect-mcp-spec/blob/HEAD/scripts/smoke-portable-hosts.mjs) |
