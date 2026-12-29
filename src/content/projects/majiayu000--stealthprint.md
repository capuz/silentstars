---
repo: "majiayu000/stealthprint"
name: "stealthprint"
description: "Python toolkit for fingerprinting anonymous LLMs on OpenAI-compatible endpoints using tokenizer, context, error, and vision probes"
readmeQualityOk: true
url: "https://github.com/majiayu000/stealthprint"
language: "Python"
languages: ["Python"]
languagePcts: [89]
topics: ["ai-research", "llm", "model-fingerprinting", "openai-compatible", "python", "tokenizer"]
stars: 33
forks: 3
openIssues: 0
closedIssues: 11
watchers: 1
contributors: 3
recentReleases: 2
createdAt: "2026-09-04T07:58:51Z"
lastCommitAt: "2026-12-29T04:35:57Z"
lastReleaseAt: "2026-12-14T09:25:20Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 93
undervaluedScore: 45
maintainers: ["majiayu000", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/6bd968129190378052b462e7c8e850bf3a79f6091d958edf20fdeb15cba63551/majiayu000/stealthprint"
---

# stealthprint

[English](https://github.com/majiayu000/stealthprint/blob/HEAD/README.md) · [中文](https://github.com/majiayu000/stealthprint/blob/HEAD/README.zh-CN.md)

A reusable library for fingerprinting stealth / anonymous models served behind
any OpenAI-compatible endpoint. The library is **bound to no model name** —
endpoint, model id, and API key are always passed explicitly; switching to a
new model means changing two parameters and rerunning the same playbook.

[First investigation](#first-investigation-compare-tokenizers-before-larger-probes) · [Layer reference](#layer-reference) · [Case studies](#case-studies)

## Install

Install the [v0.2.0 source](https://github.com/majiayu000/stealthprint/tree/v0.2.0)
from GitHub with Python 3.9+ and Git. In a virtual environment, run:

```bash
python -m pip install "stealthprint[all] @ git+https://github.com/majiayu000/stealthprint.git@v0.2.0"
stealthprint --help
```

This includes tokenizers, tiktoken and Pillow. For the base package, omit
`[all]`. To install the CLI in isolation instead, choose one of these commands:
