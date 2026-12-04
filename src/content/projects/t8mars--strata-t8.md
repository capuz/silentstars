---
repo: "T8mars/Strata-T8"
name: "Strata-T8"
description: "Strata Windows portable distribution with bundled Python, model-free releases, verified updates and upstream synchronization"
originalDescription: "Strata Windows portable distribution with bundled Python, model-free releases, verified updates and upstream synchronization"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/T8mars/Strata-T8"
language: "C++"
languages: ["C++", "Python"]
languagePcts: [39, 32]
stars: 42
forks: 2
openIssues: 0
closedIssues: 4
watchers: 0
contributors: 325
recentReleases: 10
createdAt: "2026-10-05T03:15:02Z"
lastCommitAt: "2026-12-04T20:24:08Z"
lastReleaseAt: "2026-10-06T10:26:44Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 90
undervaluedScore: 44
maintainers: ["Niko1221", "T8mars", "phosphorhouse"]
openGraphImageUrl: "https://opengraph.githubassets.com/3a741e3d8560792916658315503b607afb32ba865f68dcd90a72eaf623d10f94/T8mars/Strata-T8"
fundingLinks: ["GITHUB:https://github.com/Niko1221", "BUY_ME_A_COFFEE:https://buymeacoffee.com/strataengine"]
---

# Strata-T8

**By T8star**

[Strata](https://github.com/Niko1221/Strata) Windows integrated distribution, providing web chat and OpenAI / Anthropic APIs. [ComfyUI nodes](https://github.com/T8mars/Comfyui-Strata-T8) are maintained and released in a separate repository.

**Bundles Python, locked dependencies, NVIDIA/AMD engines and runtime libraries. VisionReady additionally includes vision weights, configuration templates and a license; the main model and MTP are distributed separately.** No need to install Python, Git or CUDA Toolkit, but compatible graphics card drivers are still required.

## New models (adapted for local 0.2.26)

**Qwen4-35B-A3B:** Both GGUF shards of Unsloth `UD-Q4_K_XL` have been verified locally. Text requires both shards; images and video frame extraction additionally require `mmproj-BF16.gguf` from the same release. Do not use the projector from Qwen3.8 or other families. Sources: [ModelScope](https://modelscope.cn/models/unsloth/Qwen4-35B-A3B-GGUF) · [Hugging Face pinned revision](https://huggingface.co/unsloth/Qwen4-35B-A3B-GGUF/tree/85a51187d937d87d799be9a10fa30732ee31432c).
