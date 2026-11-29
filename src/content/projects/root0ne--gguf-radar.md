---
repo: "Root0ne/gguf-radar"
name: "gguf-radar"
description: "Checks LLM model files for hidden malware and poisoned chat templates without running them, and builds clean copies of GGUF files."
readmeQualityOk: true
url: "https://github.com/Root0ne/gguf-radar"
homepage: "https://malspark.com/blog/malicious-gguf-models-hugging-face/"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["cdr", "chat-template", "gguf", "huggingface", "llm-security", "malware-analysis", "safetensors", "supply-chain-security", "yara"]
stars: 339
forks: 30
openIssues: 0
closedIssues: 0
watchers: 3
contributors: 4
recentReleases: 4
createdAt: "2026-11-27T16:43:35Z"
lastCommitAt: "2026-11-29T09:46:44Z"
lastReleaseAt: "2026-11-28T21:01:33Z"
status: "newborn"
tags: []
healthScore: 89
undervaluedScore: 24
maintainers: ["Root0ne", "dependabot[bot]", "zachisfine"]
openGraphImageUrl: "https://opengraph.githubassets.com/41c0fbecfb3e75f4aefd0424cba561e85c74f7d5c705ae2111c2b1edae267f7a/Root0ne/gguf-radar"
---

# GGUF Radar

GGUF Radar checks LLM model files for hidden malware and poisoned chat templates. It never runs the model or its template. If it finds something in a GGUF file, it can also build a clean copy of that file with the same model weights.

It works on GGUF files on your disk and on models hosted on Hugging Face. For Hugging Face models it downloads only the small parts it needs, so a scan takes seconds even for very large models. It also checks the chat templates of Safetensors and PyTorch models.

## Why this matters

A GGUF file holds the model weights and a chat template, which is a small program that formats every conversation before the model reads it. Attackers have used both. They hide programs after the end of the weights, where model loaders never look, and they change the chat template so that the model tells the user to run a command or tells a coding agent to download a script. These attacks are described in [this research post](https://malspark.com/blog/malicious-gguf-models-hugging-face/).

## Install

GGUF Radar needs Python 3.10 or newer.

```bash
pip install git+https://github.com/Root0ne/gguf-radar
```

## Quick start

Check a file on your disk:
