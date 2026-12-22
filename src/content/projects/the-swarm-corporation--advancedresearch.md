---
repo: "The-Swarm-Corporation/AdvancedResearch"
name: "AdvancedResearch"
description: "An open source and enterprise-grade implementation of the orchestrator-worker pattern from Anthropic's paper, \"How we built our multi-agent research system,\" using the swarms framework."
readmeQualityOk: true
url: "https://github.com/The-Swarm-Corporation/AdvancedResearch"
homepage: "https://swarms.ai"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["agents", "ai", "anthropic", "claude", "claude-sonnet", "langchain", "llms", "multi-agent", "swarms-agents", "graphworkflow"]
stars: 41
forks: 8
openIssues: 6
closedIssues: 4
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2025-07-25T17:43:02Z"
lastCommitAt: "2026-12-22T20:13:40Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 77
undervaluedScore: 46
maintainers: ["kyegomez"]
openGraphImageUrl: "https://opengraph.githubassets.com/9c096b38a8206be241a0f1483668f1d409464058a6b5020b0712fe01d34c5e6a/The-Swarm-Corporation/AdvancedResearch"
fundingLinks: ["GITHUB:https://github.com/kyegomez"]
---

# Advanced Multi-Agent Research

An implementation of the orchestrator-worker pattern from Anthropic's ["How we built our multi-agent research system"](https://www.anthropic.com/research/multi-agent-research-system), built on the [Swarms framework](https://github.com/kyegomez/swarms) and [Exa](https://exa.ai) search. A lead researcher plans the query, parallel search subagents research each part with Exa, the lead writes the report and decides whether gaps need another round, and a citation agent checks every claim against the sources.

**[Read the paper (PDF)](https://github.com/The-Swarm-Corporation/AdvancedResearch/blob/main/paper/advanced_research.pdf)**

## Installation

```bash
pip3 install -U advanced-research

# uv pip install -U advanced-research
```

## Environment Variables

```bash
OPENAI_API_KEY="your_openai_api_key_here"   # or ANTHROPIC_API_KEY, GROQ_API_KEY, ...
EXA_API_KEY="your_exa_api_key_here"         # https://dashboard.exa.ai/api-keys
```
