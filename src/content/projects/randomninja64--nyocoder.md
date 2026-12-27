---
repo: "randomNinja64/NyoCoder"
name: "NyoCoder"
description: "AI-Assisted Coding For Visual Studio 2005+"
readmeQualityOk: true
url: "https://github.com/randomNinja64/NyoCoder"
language: "C#"
languages: ["C#"]
languagePcts: [100]
stars: 5
forks: 0
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2025-12-16T14:08:31Z"
lastCommitAt: "2026-12-27T18:28:04Z"
lastReleaseAt: "2026-08-25T16:59:02Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 67
undervaluedScore: 58
maintainers: ["randomNinja64"]
openGraphImageUrl: "https://opengraph.githubassets.com/0f90cfcfd6c94825f47c2e44449f1bf07258766925da5d0e1b6ad1725ecca25a/randomNinja64/NyoCoder"
---

# NyoCoder

## Description 

An extension targeting Visual Studio 2010-2015 that enables AI-assisted coding with OpenAI-compatible endpoints (llama.cpp, LM Studio, etc.)

## Configuration (Options > NyoCoder Options...)

On first use, if `%APPDATA%\NyoCoder\NyoCoder.ini` does not exist, a setup wizard walks through all options (defaults pre-selected). Settings can also be changed later via Tools → Options → NyoCoder.

- **General**
  - **API Key** - API key (if required by model provider)
  - **LLM Server** (http(s)://ip:port/v1 or http(s)://url/v1) - URL for your AI endpoint.
  - **Model** - Model to use
  - **Reasoning Effort** - Amount of reasoning performed by a model (sent as `reasoning_effort` in API requests). Leave blank to use the API default. Supported values: `none`, `minimal`, `low`, `medium`, `high`, `xhigh`.
- **Context**
  - **Context Window Size** - If known, can be set here to enable automatic context summarization when context fills.
