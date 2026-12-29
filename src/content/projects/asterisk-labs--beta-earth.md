---
repo: "asterisk-labs/beta-earth"
name: "beta-earth"
description: "Emulator of AlphaEarth"
readmeQualityOk: true
url: "https://github.com/asterisk-labs/beta-earth"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 92
forks: 4
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-04-06T11:15:24Z"
lastCommitAt: "2026-12-29T17:52:45Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 75
undervaluedScore: 14
maintainers: ["mikonvergence"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1202756200/86806ae3-2048-4097-a557-b8faf3394882"
---

**Embedding Sentinel-2 and Sentinel-1 with a Little Help of AlphaEarth**

> 📄 **Paper:** EarthArXiv preprint, [doi:10.31223/X5GN8B](https://doi.org/10.31223/X5GN8B) (PDF copy: [`docs/beta_earth_preprint.pdf`](https://github.com/asterisk-labs/beta-earth/blob/HEAD/docs/beta_earth_preprint.pdf)). Architecture, evaluation on 6,250 test tiles, modality attribution and multi-temporal aggregation. Extended abstracts were presented at the MORSE workshop (CVPR 2026) and the ISPRS Congress 2026.

---

## What is BetaEarth?

BetaEarth produces dense 10 m geospatial embedding fields from Sentinel-2 and Sentinel-1 imagery. It is trained to approximate the outputs of [AlphaEarth Foundations](https://developers.google.com/earth-engine/datasets/catalog/GOOGLE_SATELLITE_EMBEDDING_V1_ANNUAL) (AEF) — the embedding product released by Google and Google DeepMind — using only AEF's public precomputed embeddings as supervision.

BetaEarth has no access to AEF's weights or architecture. It is an independent model, not a variant or extension of AEF. Emulation quality is below AEF's, but BetaEarth runs locally on any Sentinel scene and its full pipeline is open.
