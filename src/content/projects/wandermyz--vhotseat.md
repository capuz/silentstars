---
repo: "wandermyz/vhotseat"
name: "vhotseat"
description: "Take turns on one GPU: hand it between a local LLM (e.g. Strata, driven by an agent like pi), ComfyUI and any other workload, never interrupting running work."
readmeQualityOk: true
url: "https://github.com/wandermyz/vhotseat"
language: "Python"
languages: ["Python"]
languagePcts: [84]
topics: ["comfyui", "local-llm", "minimax-h3", "pi-agent", "qwen38-flash-next", "scheduler", "strata"]
stars: 18
forks: 7
openIssues: 0
closedIssues: 1
watchers: 2
contributors: 3
recentReleases: 1
createdAt: "2026-10-18T06:17:37Z"
lastCommitAt: "2026-12-26T10:25:36Z"
lastReleaseAt: "2026-10-18T21:27:52Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 52
maintainers: ["wandermyz", "fainalbat"]
openGraphImageUrl: "https://opengraph.githubassets.com/7964c6a74bb35200b338e800550d9b199c37f9ad29d54404f213a551d9a812c6/wandermyz/vhotseat"
---

# vhotseat

**Want your local LLM agent to drive ComfyUI on the same consumer graphics
card?** Without coordination, the first video render lands on top of the
loaded LLM, and something runs out of memory. **Boom, OOM!**

vhotseat makes [Strata](https://github.com/Niko1221/Strata) and
[ComfyUI](https://github.com/comfyanonymous/ComfyUI) take turns on VRAM *and*
RAM: when the agent queues a render, the LLM is unloaded; when it asks the LLM
its next question, ComfyUI is freed. Neither ever loads on top of the other,
and **running work is never interrupted**: not an answer the LLM is writing,
not a render in progress.

> v-hotseat: VRAM hotseat. Hot-seat multiplayer: one device, players take
> turns, nobody is kicked out mid-turn.

**Tested on:**

| Part | Tested with |
| --- | --- |
| GPU / RAM | RTX 5070 Ti (16 GB VRAM), 64 GB RAM |
| LLM | Strata serving Qwen3.8-Flash-Next IQ3_XXS (128K context) |
| Agent | [pi](https://github.com/earendil-works/pi) |
| ComfyUI | MiniMax H3 video (int8 `fl2va` / `ref2va`) |

With this setup, pi drove long-running video workflows unattended, over
several rounds of render → review → render, overnight.
