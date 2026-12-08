---
repo: "openmodelsrun/openmodels"
name: "openmodels"
description: "Developer infrastructure for discovering and comparing LLM models and providers"
readmeQualityOk: true
url: "https://github.com/openmodelsrun/openmodels"
homepage: "https://www.openmodels.run"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["chatgpt", "claude", "deepseek", "gemini", "gemma", "glm", "kimi", "llms", "mimo", "minimax"]
stars: 8
forks: 10
openIssues: 1
closedIssues: 2
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-05-07T09:37:30Z"
lastCommitAt: "2026-12-08T13:41:10Z"
lastReleaseAt: "2026-05-23T12:25:32Z"
status: "thriving"
tags: ["solo_builder", "fork_magnet"]
healthScore: 83
undervaluedScore: 70
maintainers: ["madeburo", "weare-linkrra", "hashim-lgtm"]
openGraphImageUrl: "https://opengraph.githubassets.com/b79ed966418c46c0ccae8ea36ebf0afdd92e6ca10e53082d34f6228661621ab2/openmodelsrun/openmodels"
discussionCount: 0
---

# OpenModels Registry

The open-source registry of LLM models, inference providers, and provider-model mappings. Community-maintained, schema-validated, and machine-readable.

**Current stats:** 248 models · 57 providers · 337 mappings

Registry 1.26.2 separates Hugging Face model files from hosted inference.
AlemLLM and ISSAI KazLLM 1.0 70B have weight links but no confirmed Hugging Face
API offer. Three partner-pinned routes retain their published prices. See the
[changelog](https://github.com/openmodelsrun/openmodels/blob/HEAD/CHANGELOG.md) for the exact routes and previous updates.

Sber's GigaChat 3.1 open-weight entries are retained as models, but their unverified hosted endpoints and USD rates are no longer listed as provider mappings. Current API access and RUB tariffs are described in the provider record and linked release notes.

## Overview

OpenModels is a structured, version-controlled registry that serves as the single source of truth for LLM model metadata, inference provider details, and provider-model mappings (including pricing and rate limits). All data is stored as human-readable YAML files and validated against JSON Schemas on every pull request.
