---
repo: "Sievehouse/gpu-lens"
name: "gpu-lens"
description: "Self-hosted, read-only GPU fleet reliability & capacity intelligence for Kubernetes. Correlates DCGM/Prometheus telemetry with K8s state into deterministic incident reports."
readmeQualityOk: true
url: "https://github.com/Sievehouse/gpu-lens"
homepage: "https://gpu-lens.onrender.com"
language: "Go"
languages: ["Go", "Python"]
languagePcts: [48, 33]
topics: ["dcgm", "golang", "gpu", "kubernetes", "mlops", "nvidia", "observability", "prometheus"]
stars: 6
forks: 2
openIssues: 0
closedIssues: 3
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-10-22T20:30:26Z"
lastCommitAt: "2026-12-11T19:53:58Z"
lastReleaseAt: "2026-11-24T11:28:22Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 88
undervaluedScore: 66
maintainers: ["mohityadav8", "BHUVANSH855"]
openGraphImageUrl: "https://opengraph.githubassets.com/58cbef54d059a2d9335f8d24c26bb51ee8b1f039ee83607bfcf295c5f930c6d5/Sievehouse/gpu-lens"
fundingLinks: ["GITHUB:https://github.com/mohityadav8", "BUY_ME_A_COFFEE:https://buymeacoffee.com/ymohit7990c"]
---

# GPU Fleet Reliability and Capacity Intelligence Platform

**GPU Lens** is a self-hosted, strictly **read-only** console that tells you what your GPUs are doing *right now* and why something is wrong. It reads NVIDIA GPUs through `nvidia-smi`, DCGM Exporter, Prometheus and the Kubernetes API (and AMD GPUs through `amd-smi`, experimental), correlates the signals, and turns them into deterministic, evidence-backed incidents and transparent capacity audits. No AI/LLM calls, no cluster changes, no guesswork.

It has two views, one click apart:

1. **Go Live** — the default. Real telemetry from this machine, your cluster, or a whole fleet of clusters, with a "check everything" preflight, alerts and an audit trail.
2. **Simulation** — six deterministic cluster scenarios you can explore with no GPU and no setup.

Try it: **<https://gpu-lens.onrender.com>** (the hosted copy has no GPUs, so Go Live honestly reports "no telemetry" there — use the **Simulation** button to explore, or run it on your own machine). The first load can take about a minute while the free host wakes up.

---
