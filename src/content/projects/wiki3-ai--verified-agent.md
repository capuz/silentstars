---
repo: "wiki3-ai/verified-agent"
name: "verified-agent"
description: "A ReAct (Reasoning Acting) agent in ACL2 for verified behavior"
readmeQualityOk: true
url: "https://github.com/wiki3-ai/verified-agent"
homepage: "https://wiki3-ai.github.io/verified-agent/"
language: "Jupyter Notebook"
languages: ["Jupyter Notebook"]
languagePcts: [58]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-01-04T21:52:15Z"
lastCommitAt: "2026-12-16T09:06:54Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 55
undervaluedScore: 40
maintainers: ["jimwhite"]
openGraphImageUrl: "https://opengraph.githubassets.com/55898f476b0d70f5afdc37942a1696342c4ae16e88fded1e1674c2d720ee9887/wiki3-ai/verified-agent"
---

# ACL2 Verified Agent

A ReAct agent with an ACL2/FTY-verified decision and state-transition core. Its live chat runtime connects to LLM providers and can dispatch ACL2 code through the HTTP MCP client.

## What is This?

This project demonstrates how to build AI agents with **formally verified decision logic**:

- **Proven Core Properties**: ACL2 proves permission implications, budget-safe transitions, and conditions that force the core to stop
- **Proven Correctness**: State transitions preserve invariants; context management preserves system prompts
- **Practical Integration**: LLM integration via local (LM Studio) or cloud (OpenAI) providers, code execution via MCP
