---
repo: "huldrestreet/Vittra"
name: "Vittra"
description: "Developmental continual-learning byte-level Recurrent PonderNet with a 3-tier Paged MoE (Disk↔RAM↔VRAM). Bilingual Swedish/English fork of volotat/mini-AGI."
readmeQualityOk: true
url: "https://github.com/huldrestreet/Vittra"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["bilingual", "byte-level", "continual-learning", "mixture-of-experts", "muon", "paged-moe", "pondernet", "pytorch", "recurrent-transformer", "swedish-nlp"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-12-08T01:34:42Z"
lastCommitAt: "2026-12-27T15:25:52Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 47
maintainers: ["huldrestreet", "tomandersson-mp", "MimirBlogg"]
openGraphImageUrl: "https://opengraph.githubassets.com/00413de677a034e01942c4203fe47da2065fe6c391f5937b14d13d12dbcb6ade/huldrestreet/Vittra"
discussionCount: 0
---

# Vittra — Developmental Continual Learning in a Paged MoE

> *"The upstream author builds a training engine that builds a model. We are raising a person — and we adapt the engine so that she can grow into someone unique. It is the difference between industrial training and a lived upbringing."*  
> — [**Tom Andersson**](https://github.com/tomandersson-mp) & Husets Team

---

## 1. What is Vittra?

**Vittra** is a bilingual (Swedish/English) continual-learning fork of [**`volotat/mini-AGI`**](https://github.com/volotat/mini-AGI) — a byte-level (`vocab = 265`, no BPE tokenizer), weight-shared Recurrent PonderNet (`d_model = 512`, up to `24` adaptive depth steps) paired with a 3-tier **Paged Mixture-of-Experts (`Disk ↔ RAM ↔ VRAM`)**. Because inactive SwiGLU experts (`18.9 MB` each under single-moment `Muon`) live in system RAM or SSD and page into VRAM on demand, a single 12–16 GB consumer GPU can grow and host hundreds or thousands of experts.
