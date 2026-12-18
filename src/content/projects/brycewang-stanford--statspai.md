---
repo: "brycewang-stanford/StatsPAI"
name: "StatsPAI"
description: "Agent-native Python toolkit for causal inference and econometrics. People and AI agents share one API and an MCP server; study protocols make an agent's run checkable; Stata/R parity grades."
readmeQualityOk: true
url: "https://github.com/brycewang-stanford/StatsPAI"
homepage: "https://brycewang-stanford.github.io/StatsPAI/"
language: "Python"
languages: ["Python"]
languagePcts: [94]
topics: ["agent-native", "ai-agents", "causal-discovery", "causal-inference", "difference-in-differences", "double-machine-learning", "econometrics", "instrumental-variables", "llm", "mcp"]
stars: 398
forks: 80
openIssues: 1
closedIssues: 20
watchers: 2
contributors: 6
recentReleases: 0
createdAt: "2025-07-26T09:53:30Z"
lastCommitAt: "2026-12-18T15:04:47Z"
lastReleaseAt: "2026-04-21T04:08:00Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 99
undervaluedScore: 39
maintainers: ["brycewang-stanford"]
openGraphImageUrl: "https://opengraph.githubassets.com/069a9f041e228d0d973bb3abffbd2ef821a08efd7bf66bd5f50ec68512f7431b/brycewang-stanford/StatsPAI"
discussionCount: 2
---

[简体中文](https://github.com/brycewang-stanford/statspai/blob/main/README_CN.md) | English

# StatsPAI: agent-native econometrics and causal inference that an AI agent can run and you can check

  &nbsp;&nbsp;&nbsp;&nbsp;
  Developed and maintained by the <strong>Stanford REAP</strong> team
  Published in the <strong><em>Journal of Open Source Software</em> (JOSS)</strong>: Wang &amp; Rozelle (2026), 11(125), 10604 · <a href="https://doi.org/10.21105/joss.10604">doi:10.21105/joss.10604</a>

StatsPAI is an agent-native Python toolkit for empirical researchers. One `import statspai
as sp` covers the everyday Stata and R workflow, from regression to difference-
in-differences, instrumental variables, regression discontinuity, synthetic
control and double machine learning. A person and an AI agent call the same
functions and get the same numbers: every function describes itself in a
machine-readable schema, and the bundled MCP server lets an agent call it
directly.

## Let an agent do the empirical work, and check what it did

An agent can run a hundred regressions and show you one. StatsPAI puts the
study in a file before anything is estimated, and keeps a record of what was.
