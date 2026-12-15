---
repo: "koic/rpeft"
name: "rpeft"
description: "RPEFT brings LoRA fine-tuning of large language models to Ruby."
readmeQualityOk: true
url: "https://github.com/koic/rpeft"
language: "Ruby"
languages: ["Ruby"]
languagePcts: [84]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 8
createdAt: "2026-08-13T15:55:39Z"
lastCommitAt: "2026-12-15T17:01:58Z"
lastReleaseAt: "2026-12-10T15:22:57Z"
status: "thriving"
tags: ["solo_builder", "funded", "release_machine"]
healthScore: 76
undervaluedScore: 48
maintainers: ["koic"]
openGraphImageUrl: "https://opengraph.githubassets.com/89754e7a0baf1476e065378e2e33c60913148397410c07311b9aca9383c09f78/koic/rpeft"
fundingLinks: ["GITHUB:https://github.com/koic"]
---

# RPEFT

RPEFT brings LoRA fine-tuning of large language models to Ruby. It provides an API and CLI that model the LoRA lifecycle,
while the heavy lifting is done by the Python ecosystem (PyTorch, Hugging Face Transformers, PEFT, Datasets, Accelerate) through PyCall.
It is an independent project, not affiliated with Hugging Face.

## Features

- LoRA fine-tuning from JSONL files or Ruby Enumerables, in plain text, instruction, and chat formats
- Training on a base model loaded in 4-bit (QLoRA), so a larger model fits in less memory
- Merging an adapter into its base model to produce a standalone model
- Generation and chat with a merged model, a Hugging Face model id, or an adapter on top of its base model
- GGUF export of a merged model for llama.cpp, Ollama, and other local runtimes, and registration with Ollama in one step
- Apple Silicon (MPS) as a first-class target, with CUDA and CPU auto-detected
- Validation loss, per-epoch checkpoints, and resuming
- Training progress through a block, and its history in the adapter metadata
- A CLI for training, merging, and generation, and `rpeft doctor` to check the Python environment
