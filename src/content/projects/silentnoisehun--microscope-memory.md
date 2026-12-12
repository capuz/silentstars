---
repo: "silentnoisehun/microscope-memory"
name: "microscope-memory"
description: "Hierarchical memory engine for AI agents. 9-level zoom (D0-D8), 12 memory layers, 13 cognitive modules, sub-microsecond D0 coordinate lookup. Pure binary mmap/SIMD storage (zero JSON at storage layer). REST API + MCP server."
readmeQualityOk: true
url: "https://github.com/silentnoisehun/microscope-memory"
language: "Rust"
languages: ["Rust"]
languagePcts: [75]
stars: 17
forks: 3
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 4
recentReleases: 7
createdAt: "2026-03-21T14:11:37Z"
lastCommitAt: "2026-12-12T18:34:00Z"
lastReleaseAt: "2026-11-23T12:42:50Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 63
maintainers: ["silentnoisehun"]
openGraphImageUrl: "https://opengraph.githubassets.com/6e3e6c6b3aacc683ffbb29d88d4de9d232eeef25f710cde998b36795c8d09afc/silentnoisehun/microscope-memory"
---

# 🧠 Microscope Memory

**A living, self-organizing cognitive memory engine for AI agents.**  
Not a database. Not a vector store. A *system that learns, dreams, and remembers* — written in 88,915 lines of pure Rust (`src/**/*.rs`, 111 files, counted 2026-12-12).

---

## 🏆 Retrieval Benchmark

**LongMemEval-S · v2.0.0 · 500 questions (`n=470` non-abstention) · zero LLM · `all-MiniLM-L6-v2`**

| Category | Microscope v2.0.0 NDCG@10 | FAISS NDCG@10 | Δ NDCG@10 | T_R@10 (Microscope vs FAISS) |
|---|---:|---:|---:|---:|
| **ALL** | **53.7** | 52.2 | +1.5 | **77.1%** vs 72.7% (+4.4%) |
| knowledge-update | **58.9** | 55.3 | +3.6 | **91.2%** vs 84.3% (+6.9%) |
| multi-session | 44.2 | 44.2 | +0.0 | **63.9%** vs 60.8% (+3.1%) |
| single-session-assistant | **76.7** | 71.1 | +5.6 | 96.4% vs **98.2%** (-1.8%) |
| single-session-preference | 42.3 | **52.7** | -10.3 | 66.7% vs 66.7% (+0.0%) |
| single-session-user | **72.4** | 65.4 | +7.0 | **96.9%** vs 89.8% (+7.0%) |
| temporal-reasoning | 42.8 | **43.0** | -0.2 | **65.7%** vs 59.1% (+6.6%) |
