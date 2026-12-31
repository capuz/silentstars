---
repo: "fabledruns/forcefield"
name: "forcefield"
description: "An ultra-fast, lightweight, local-first AI agent harness for running specialized agents in Go."
readmeQualityOk: true
url: "https://github.com/fabledruns/forcefield"
language: "Go"
languages: ["Go"]
languagePcts: [98]
topics: ["ai", "ai-agents", "developer-tools", "go", "golang", "harness", "skills"]
stars: 9
forks: 0
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 2
recentReleases: 8
createdAt: "2026-07-24T14:05:36Z"
lastCommitAt: "2026-12-24T15:22:54Z"
lastReleaseAt: "2026-12-24T15:35:26Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 97
undervaluedScore: 59
maintainers: ["fabledruns", "Copilot"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1311100791/9a6332dd-17f9-48db-8b8c-95ae61f53036"
postedAt: "2026-11-15T08:26:35.957Z"
---

<img
      src="https://dodolaunch.com/badge/superprime?theme=light&type=launched"
      alt="Forcefield on DodoLaunch"
      width="200"
      height="54"
    />
  &nbsp;&nbsp;
    <img
      src="https://peerlist.io/api/v1/projects/embed/PRJH6A7OMP7DM9JK9CODMPQQKQQAJB?showUpvote=true&theme=light"
      alt="Forcefield on Peerlist"
      height="54"
    />

---

## Overview

Forcefield is a local-first AI agent harness written in Go (`module forcefield`, Go `1.26.4`). It compiles to a single static binary (`ff`) with zero accounts, zero cloud sync, and zero telemetry.

It provides the host runtime around a language model: multi-turn agent loop, tool dispatch, permission gating, on-demand skills, project-scoped memory, atomic session recovery, MCP server integration, native multi-agent orchestration, and Babbage persistent task/swarm execution.

Forcefield works with local inference servers (**AMD Lemonade**, Ollama, LM Studio, llama.cpp) and remote API providers (**Nebius Token Factory**, Anthropic, OpenAI, Google Gemini, Vertex AI, AWS Bedrock, Azure AI, NVIDIA NIM, Groq, Mistral, Together, OpenRouter, and OpenCode). Running models locally is optional.
