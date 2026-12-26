---
repo: "mrchatam/Trace"
name: "Trace"
description: "Local-first project knowledge graph + progressive planning for AI coding agents (CLI, MCP, optional GUI)."
readmeQualityOk: true
url: "https://github.com/mrchatam/Trace"
language: "Go"
languages: ["Go"]
languagePcts: [97]
topics: ["ai-agents", "developer-tools", "golang", "knowledge-graph", "local-first", "mcp", "sqlite", "tree-sitter"]
stars: 12
forks: 0
openIssues: 53
closedIssues: 42
watchers: 0
contributors: 3
recentReleases: 3
createdAt: "2026-08-15T00:05:25Z"
lastCommitAt: "2026-12-26T20:49:24Z"
lastReleaseAt: "2026-12-26T20:50:21Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 48
maintainers: ["mrchatam", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/d3f54cb2fe34de59592f6be7d3771066d5ff33513a221787820bab81b306ca07/mrchatam/Trace"
discussionCount: 0
---

# Trace

Decision record + flight recorder for AI coding agents, local-first.

Trace records **what was decided and what happened**: goals, tasks,
decisions, assumptions, discoveries, claims, evidence and reviews in a
versioned SQLite store under `.trace/`, plus an append-only event
history. Agents report consequential actions as they happen
(`trace record` / MCP `trace_record`); `trace timeline` reads the
history back in insertion order. Trace does not capture transcripts or
tool calls by itself — an action nobody reports is an action the
recorder never saw.

Decisions bind future agent work like rules: layered (skeleton →
pages → contents → styles/architecture), scoped to the code they
govern via `applies_to` path globs, and changeable only through a
recorded protocol with explicit authority — some decisions only the
user may change, others an agent may supersede on its judgement with
recorded why. Binding, not frozen; silent drift is the failure mode.
It is deliberately **not** another general knowledge graph or
agent-memory system: a registry plus a compiler, not retrieval.
