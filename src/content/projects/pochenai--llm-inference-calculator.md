---
repo: "pochenai/llm-inference-calculator"
name: "llm-inference-calculator"
description: "A static performance model for LLM inference: given (model, GPU, interconnect, workload), instantly answer VRAM feasibility, latency(TTFT, TPOT, ITL), and throughput."
readmeQualityOk: true
url: "https://github.com/pochenai/llm-inference-calculator"
homepage: "https://llm-inference-calculator-delta.vercel.app"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [97]
topics: ["llm-inference", "llm", "llm-tools", "deepseek", "glm", "huggingface", "kimi", "parallelism", "qwen", "throughput-performance"]
stars: 38
forks: 4
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-08-16T01:15:13Z"
lastCommitAt: "2026-12-29T23:04:22Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 95
undervaluedScore: 33
maintainers: ["pochenai", "connormatthewdouglas", "shanhaoli"]
openGraphImageUrl: "https://opengraph.githubassets.com/bdd703a138dac8ce7d11f147b5ce8b89fc2413e49bc0e970879a6b48ecba1ba8/pochenai/llm-inference-calculator"
---

# LLM Inference Calculator

**A static performance model for LLM inference: given (model, GPU, interconnect, workload), instantly answer VRAM feasibility, latency, and throughput.**

**[中文](https://github.com/pochenai/llm-inference-calculator/blob/HEAD/README_ZH.md)**

[**Try it online →**](https://llm-inference-calculator-delta.vercel.app/)

---

## 🎉 Features

**Ready-to-use hardware and model libraries:**

- **436 models**: Dense and MoE architectures, from SmolLM 135M to Kimi K3.1 Pro 2.8T, organized in 6 parameter tiers
- **110+ NVIDIA GPUs**: Datacenter (H100/H200/B200/GB200), DGX, GTX 9/10/16, RTX 20/30/40/50, and full Pro lineup
- **5 KV cache variants**: Standard MHA/GQA, MLA (DeepSeek V3), Linear Attention (Qwen3-Next), SSM/Mamba (Jamba), Sliding Window (Gemma 3)
- **Interconnect presets**: NVLink 3/4/5, PCIe, InfiniBand NDR/X800, Spectrum-X Ethernet

**Two-phase Roofline performance model:**
