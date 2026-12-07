---
repo: "Blackwood416/Aila"
name: "Aila"
description: "An inference engine built with SYCL + Aurex ( a GPU kernel library optimized for DG2 )"
readmeQualityOk: true
url: "https://github.com/Blackwood416/Aila"
language: "C++"
languages: ["C++"]
languagePcts: [84]
topics: ["cpp", "intel-arc", "intel-graphics", "llm-inference", "sycl"]
stars: 38
forks: 3
openIssues: 1
closedIssues: 4
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2026-04-01T13:02:07Z"
lastCommitAt: "2026-12-07T14:04:24Z"
lastReleaseAt: "2026-08-31T14:39:50Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 95
undervaluedScore: 43
maintainers: ["Blackwood416"]
openGraphImageUrl: "https://opengraph.githubassets.com/400f8fe34ac5a99b8d1b4ac0db89ad25658b55bb7faf679d39f46a22d1c724ce/Blackwood416/Aila"
---

---

**Aila** is a native C++ / SYCL / Level Zero inference runtime built for **Intel Arc (Xe-HPG / DG2)** GPUs and powered by **[Aurex](https://github.com/Blackwood416/Aurex)** ESIMD XMX (`dpasw`) kernels and closed native Level Zero Regular Command List Decode Graphs. It runs bitsandbytes NF4-quantized and BF16 models—including **Qwen4-35B-A3B**, **Qwen3.8-Flash-Next (MoE Hybrid)**, **Qwen3.5 Hybrid**, **Qwen3 Dense**, **DiffusionGemma**, and co-hosted **ASR / ForcedAligner / TTS / YOLO26**—through an isolated split-runtime architecture with a zero-build offline OpenAI-compatible HTTP/SSE server and live telemetry WebUI.
