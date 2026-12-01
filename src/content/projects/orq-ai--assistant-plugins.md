---
repo: "orq-ai/assistant-plugins"
name: "assistant-plugins"
description: "Coding Agents skills for systematically evaluating LLM pipelines on the orq.ai platform"
readmeQualityOk: true
url: "https://github.com/orq-ai/assistant-plugins"
homepage: "https://docs.orq.ai/"
language: "Python"
languages: ["Python"]
languagePcts: [79]
stars: 6
forks: 0
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 10
recentReleases: 10
createdAt: "2026-03-04T18:43:07Z"
lastCommitAt: "2026-12-01T11:59:55Z"
lastReleaseAt: "2026-11-18T09:21:36Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 77
undervaluedScore: 59
maintainers: ["ChielToto", "Baukebrenninkmeijer", "KarinaKKarinaK"]
openGraphImageUrl: "https://opengraph.githubassets.com/4dc44bfebe83a3db64c6594a04fb3efbd5cfe4801a323322c3c2e4319ac48b00/orq-ai/assistant-plugins"
---

# Orq.ai Agent Skills

Agent Skills for the full **Build → Evaluate → Optimize** lifecycle of LLM pipelines on [orq.ai](https://orq.ai). 

**Skills** are multi-step workflows that require reasoning (e.g. build an agent, run an experiment); 

**Commands** are quick actions for immediate results (list traces, show analytics). 

Each skill encodes best practices from prompt engineering, agent design, evaluation methodology, and experimentation into repeatable workflows. From creating agents and writing prompts, through trace analysis and dataset generation, to running validated experiments and iterating on results. 

Built on the [Agent Skills](https://agentskills.io/home#adoption) standard format, so it works with any compatible agent (Claude Code, Cursor, Gemini CLI, and others).

## Setup

### Prerequisites

- An [orq.ai](https://orq.ai) account
- An API key from [Settings → API Keys](https://my.orq.ai)

  ```bash
  export ORQ_API_KEY=your-key-here
  ```
