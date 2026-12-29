---
repo: "eliorodr2104/checkpoint-to-silicon"
name: "checkpoint-to-silicon"
description: "AOT compiler that compiles Hugging Face LLMs into native Apple Silicon arm64 binaries (SME2, Metal, SSD expert streaming, DFlash2)."
readmeQualityOk: true
url: "https://github.com/eliorodr2104/checkpoint-to-silicon"
homepage: "https://huggingface.co/eliorodr2104/c2si-qwen4-35b-a3b-compiled-m4"
language: "C"
languages: ["C", "Python"]
languagePcts: [71, 22]
topics: ["aot-compiler", "apple-silicon", "arm64", "llm", "macos", "metal", "moe", "quantization", "qwen4"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-12-07T18:10:31Z"
lastCommitAt: "2026-12-29T11:57:23Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 51
maintainers: ["eliorodr2104"]
openGraphImageUrl: "https://opengraph.githubassets.com/a6d070c4abdb337cf315ec1333aed3030323b0b95efd2688e27132396668ab84/eliorodr2104/checkpoint-to-silicon"
---

# Checkpoint to Silicon — C2Si

[English](https://github.com/eliorodr2104/checkpoint-to-silicon/blob/HEAD/docs/en/README.md) · [Italiano](https://github.com/eliorodr2104/checkpoint-to-silicon/blob/HEAD/docs/it/README.md) · [Español VE](https://github.com/eliorodr2104/checkpoint-to-silicon/blob/HEAD/docs/es-VE/README.md)

*C2Si, pronounced “see to see”.* **The model gives the executable its shape.**

The repository name is `checkpoint-to-silicon`. The compiler command is `c2si`.

`c2si` compiles a local Hugging Face language model for inference on Apple Silicon. It reads the checkpoint’s configuration and tensors, chooses how to store the weights, and generates a macOS arm64 executable with a schedule specialized for that model. A dense model carries its weights in the executable. A mixture-of-experts (MoE) model keeps the expert weights in a companion `OUTPUT.experts` file for streaming.
