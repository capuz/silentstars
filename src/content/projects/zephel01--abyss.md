---
repo: "zephel01/Abyss"
name: "Abyss"
description: "Run 50-280 GB MoE LLMs (DeepSeek V4/V4.1 Flash, GLM-5.3-Flash, Qwen3.8-Flash-Next, Ornith) on one consumer GPU: experts spread over VRAM, RAM and NVMe SSD. Browser chat + OpenAI/Anthropic APIs. CUDA, ROCm, DGX Spark."
readmeQualityOk: true
url: "https://github.com/zephel01/Abyss"
homepage: "https://huggingface.co/zephel01"
language: "Cuda"
languages: ["Cuda", "C++", "Python"]
languagePcts: [38, 33, 25]
topics: ["cuda", "deepseek", "dgx-spark", "gguf", "glm", "inference", "llm", "local-llm", "mixture-of-experts", "moe"]
stars: 103
forks: 19
openIssues: 16
closedIssues: 54
watchers: 1
contributors: 14
recentReleases: 10
createdAt: "2026-10-10T21:55:30Z"
lastCommitAt: "2026-12-29T17:28:21Z"
lastReleaseAt: "2026-10-13T13:31:34Z"
status: "thriving"
tags: ["solo_builder", "funded", "release_machine"]
healthScore: 94
undervaluedScore: 38
maintainers: ["zephel01", "mdad-elec"]
openGraphImageUrl: "https://opengraph.githubassets.com/915ce48a182798d9958d9b1f7687f745e10e488034c356723b0aba25e4a56371/zephel01/Abyss"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/peasantsmith"]
---

# Abyss

**Run 50-280 GB mixture-of-experts models — DeepSeek V4 / V4.1 Flash, GLM-5.3-Flash, Qwen3.8-Flash-Next, Qwen4, Ornith-1.5 —
on one consumer GPU, with the experts spread over VRAM, RAM and the SSD.**

**v1.3.250: Qwen4-35B-A3B drafts with its own MTP block (same output; setup's default for UD-IQ2_XXS): on an RTX 5090 faster than DFlash 2 on Japanese and long documents, DFlash 2 stays ahead on UD-Q4_K_XL code ([which drafter](https://github.com/zephel01/Abyss/blob/HEAD/docs/MANUAL.md#qwen4-35b-a3b-beta)).**

**New in v1.3.245-249: Qwen4-35B-A3B (beta) - unsloth and ggml-org GGUFs, its n-gram table read from the SSD; with RadixArk's DFlash 2 drafter (v1.3.246, same output) up to 374 tok/s on code on an RTX 5090, and since v1.3.248 Japanese no slower than without it. v1.3.249: RadixArk's NVFP4 checkpoint converts to a GGUF (for a 16 GB GPU; on 32 GB the UD-Q4_K_XL stays faster), and `--uncensor` takes a direction a layer, with Japanese build prompts in the repo ([details](https://github.com/zephel01/Abyss/blob/HEAD/docs/MANUAL.md#qwen4-35b-a3b-beta)).**

%20%C2%B7%20Windows-lightgrey)

-ED1C24?logo=amd&logoColor=white)
-76B900)
