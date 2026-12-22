---
repo: "dgrauet/mlx-forge"
name: "mlx-forge"
description: "Convert, quantize, split, and validate ML models for Apple MLX on Apple Silicon"
readmeQualityOk: true
url: "https://github.com/dgrauet/mlx-forge"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 20
forks: 4
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-03-10T21:48:38Z"
lastCommitAt: "2026-12-22T12:46:57Z"
lastReleaseAt: "2026-07-26T07:52:26Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 86
undervaluedScore: 45
maintainers: ["dgrauet", "dgrauet-release-bot[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/6ab0277080782c85a31739a76e8db75580128ee2b9ceb2e4fbeb9e67aacf4dd8/dgrauet/mlx-forge"
---

# MLX Forge

Convert, quantize, split, validate, and upload ML models for [Apple MLX](https://github.com/ml-explore/mlx) on Apple Silicon.

> **Tip:** if you use Claude Code for MLX ports, the [`mlx-porting`](https://github.com/dgrauet/claude-skill-mlx-porting) skill wraps the end-to-end porting workflow (scaffolding, parity testing, attention patterns, pitfalls) and delegates weight conversion to `mlx-forge`.

## Features

- **Convert** PyTorch checkpoints to MLX format (safetensors, channels-last conv layout)
- **Quantize** model weights to 4, 5, 6 or 8 bits with selective layer targeting
- **Split** large unified model files into per-component files for memory-constrained machines
- **Validate** converted models: file structure, key naming, weight shapes, quantization integrity
- **Upload** converted models to HuggingFace Hub with auto-derived repo naming, model cards, and collections
