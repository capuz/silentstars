---
repo: "kbelludoo/torchnim"
name: "torchnim"
description: "PyTorch-like tensor + autograd + nn core in pure Nim — no Python, no libtorch, zero dependencies"
readmeQualityOk: true
url: "https://github.com/kbelludoo/torchnim"
language: "Nim"
languages: ["Nim", "Cuda"]
languagePcts: [80, 20]
stars: 11
forks: 1
openIssues: 8
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-12-27T14:57:53Z"
lastCommitAt: "2026-12-29T17:48:47Z"
lastReleaseAt: "2026-12-27T19:40:32Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 70
undervaluedScore: 24
maintainers: ["kbelludoo"]
openGraphImageUrl: "https://opengraph.githubassets.com/44c12344144dfc7abb39a24de47ac791d29450247d23923c6ade4c4e95012d08/kbelludoo/torchnim"
---

# torchnim

Um núcleo tipo PyTorch **em Nim puro**: tensor + autograd + `nn`, sem Python,
sem libtorch/ATen e sem dependência nenhuma além da stdlib do Nim.
API familiar para quem vem do PyTorch, binário nativo único no fim.

## Instalação

O torchnim está na **lista oficial do Nimble**. Instale com:

```bash
nimble install torchnim
```

Depois, no seu código: `import torchnim`.

> Estado: v0.7.0 + fases 4/5 na main (performance CPU, safetensors, Conv2d na GPU); release nova é decisão do mantenedor.
