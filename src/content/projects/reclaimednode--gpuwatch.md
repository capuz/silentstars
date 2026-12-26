---
repo: "ReclaimedNode/gpuwatch"
name: "gpuwatch"
description: "Agentless nvtop-style web dashboard for NVIDIA and Apple Silicon GPU machines over SSH, with model-server detection (vLLM, llama.cpp, Ollama, oMLX, InvokeAI, Plex, Jellyfin, Frigate)"
readmeQualityOk: true
url: "https://github.com/ReclaimedNode/gpuwatch"
language: "Python"
languages: ["Python", "HTML"]
languagePcts: [70, 30]
stars: 7
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 8
createdAt: "2026-11-13T21:57:33Z"
lastCommitAt: "2026-12-26T20:37:26Z"
lastReleaseAt: "2026-12-26T08:23:24Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 85
undervaluedScore: 42
maintainers: ["ReclaimedNode", "dependabot[bot]", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/ffe48e92eb2b6d1837bf7208964b4517412b0393130df3cd4ccd5ae49445bd86/ReclaimedNode/gpuwatch"
---

# gpuwatch

**An nvtop-style web dashboard for every GPU machine on your LAN: NVIDIA and Apple Silicon side by side, with no agent to install.**

One small container (the *hub*) connects to each machine over SSH, runs a tiny collector in memory, and streams live GPU stats back to a single page. It also recognises what each machine is serving (vLLM, TensorFold, mlx-serve, llama.cpp, Ollama, oMLX, InvokeAI, ComfyUI, Plex, Jellyfin, Frigate) and shows requests, queue and tokens/s.

Click ⧉ on any machine to open it in a floating window. Windows can be moved, resized and stacked, and they remember where you left them:
