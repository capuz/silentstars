---
repo: "ussoewwin/ComfyUI-NunchakuFluxLoraStacker"
name: "ComfyUI-NunchakuFluxLoraStacker"
description: "Nunchaku FLUX LoRA Stacker with dynamic UI control and various tools"
readmeQualityOk: true
url: "https://github.com/ussoewwin/ComfyUI-NunchakuFluxLoraStacker"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [78, 21]
stars: 22
forks: 2
openIssues: 4
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 7
createdAt: "2025-10-20T23:55:34Z"
lastCommitAt: "2027-01-01T11:38:31Z"
lastReleaseAt: "2026-12-26T03:12:05Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 76
undervaluedScore: 58
maintainers: ["ussoewwin"]
openGraphImageUrl: "https://opengraph.githubassets.com/6d5df1d3b48be0e802e55836bf769031b3e1f6273d2fb2bb43462038dc0c5a05/ussoewwin/ComfyUI-NunchakuFluxLoraStacker"
fundingLinks: ["GITHUB:https://github.com/ussoewwin"]
---

# ComfyUI-NunchakuFluxLoraStack-and-VariousTools

This repository provides **thirteen custom nodes** for ComfyUI:

On **AMD / ROCm** (and other setups where the official `nunchaku` package cannot import), **Nunchaku FLUX–oriented features stay disabled** so this pack can still load and the **other nodes remain usable**. Guarding nunchaku imports so a missing or failed nunchaku install does not take down the whole pack was the idea of the pull-request author **[0xDELUXA](https://github.com/0xDELUXA)** ([PR #6](https://github.com/ussoewwin/ComfyUI-NunchakuFluxLoraStacker/pull/6)).

1. **FLUX LoRA Loader V2** (`FluxLoraMultiLoader_10`) - Dynamic multi-LoRA loading with combo box UI for Nunchaku FLUX models
    

2. **LoRA Stacker V2** (`LoraStackerV2_10`) - Universal LoRA loader for standard SD models (SDXL, Flux, WAN2.2, etc.) with dynamic 10-slot UI
    

3. **LoRA Stacker V3** (`LoraStackerV3_10`) - Same as V2 for standard SD models, plus **global `toggle_all`** and **per-slot `enabled` toggles** for quick A/B and partial stacks
