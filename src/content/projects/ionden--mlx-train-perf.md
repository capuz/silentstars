---
repo: "IonDen/mlx-train-perf"
name: "mlx-train-perf"
description: "Fused, logit-free linear-cross-entropy loss, RAM-fit planner, and benchmark harness for MLX fine-tuning on Apple Silicon"
readmeQualityOk: true
url: "https://github.com/IonDen/mlx-train-perf"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["apple-silicon", "benchmark", "cross-entropy", "deep-learning", "fine-tuning", "language-models", "llm", "lora", "machine-learning", "macos"]
stars: 7
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 4
createdAt: "2026-07-03T19:19:41Z"
lastCommitAt: "2026-12-11T19:57:27Z"
lastReleaseAt: "2026-10-24T15:13:21Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 86
undervaluedScore: 33
maintainers: ["IonDen"]
openGraphImageUrl: "https://opengraph.githubassets.com/ee700e7f86d76007dc3beb39fcd51813b4a48e16dc83eba32bd3cda0d8fa0732/IonDen/mlx-train-perf"
discussionCount: 0
---

# mlx-train-perf

Fine-tuning with [MLX](https://github.com/ml-explore/mlx) on an Apple Silicon Mac can run out of memory partway through, and you cannot tell beforehand whether your settings will fit.

You need `mlx-train-perf` if you fine-tune with [mlx-lm](https://github.com/ml-explore/mlx-lm) and hit memory limits, or maintain an MLX trainer. It adds these to mlx-lm's LoRA training (small add-on weights on a frozen model):

- A fused loss that never builds the logits (the full table of next-token scores).
- A planner that checks a run fits your RAM before you download the weights.
- A training path for the GatedDelta (linear-attention) layers of Qwen 3.5.
- Sequence packing, which fills each training row with several short examples.
- One command to benchmark your Mac and share the result.

## Try it

```bash
pip install mlx-train-perf huggingface_hub
hf download mlx-community/Qwen3-8B-4bit config.json --local-dir ./Qwen3-8B-4bit
mlx-train-perf plan --config ./Qwen3-8B-4bit/config.json --batch 1 --seq-len 4096 --lora-rank 8
```
