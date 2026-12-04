---
repo: "Atlas3DSS/atlas-ingine"
name: "atlas-ingine"
description: "Local Apache-2.0 C++/CUDA LLM inference server (ingine-serve) with OpenAI and Anthropic APIs, bounded-VRAM long context, host-enforced Verified Ledger gating, and closed-form multimodal bridges for NVIDIA GPUs (6–96 GB)."
readmeQualityOk: true
url: "https://github.com/Atlas3DSS/atlas-ingine"
language: "C++"
languages: ["C++", "Python"]
languagePcts: [58, 20]
stars: 16
forks: 3
openIssues: 0
closedIssues: 5
watchers: 0
contributors: 7
recentReleases: 2
createdAt: "2026-11-24T00:14:02Z"
lastCommitAt: "2026-12-04T20:25:14Z"
lastReleaseAt: "2026-11-27T13:28:53Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 53
maintainers: ["Atlas3DSS"]
openGraphImageUrl: "https://opengraph.githubassets.com/4bd22e2e1422cdc41cdb6497ccb1ee67b9be591316344279baa4b68ffff946bd/Atlas3DSS/atlas-ingine"
---

# Atlas-Ingine

`atlas-ingine` is a local C++/CUDA inference server (`ingine-serve`) with OpenAI-compatible (`/v1/chat/completions`) and Anthropic Messages-compatible (`/v1/messages`) endpoints, forked from [satellitedown/ingine](https://github.com/satellitedown/inkling-2-mini-abliterated-ingine) under Apache-2.0. It runs on your own NVIDIA GPU (`6 GB` to `268.6 GiB`, Pascal through Blackwell) with no cloud service or per-token fees.

- **Measured single-card serving & economics (`SemiAnalysis AgentX`, `4` sessions, Dec 2026 pricing).** On `Inkling-2-Mini` (`NVFP4`), `atlas-ingine` serves `166.10` output tok/s (`350.7` tok/s per session, `20,015` total tok/s, `0.458 tok/s/W`, `$2.24/1M` 50%-use break-even at Dec 2026 `$16,000` NVIDIA direct list) on `1× RTX PRO 6000` (`96 GB`) and `87.11` output tok/s (`$1.29/1M` break-even at `$4,000` NIB street) over a 1-hour valid run on `1× RTX 4090` (`24 GB`). On `Qwen3.8-27B` (`NVFP4`, PR `#124` on `main`), `atlas-ingine` completes a valid 60-request AgentX run at `329.3 W` (`0.042` vs.
