---
repo: "skyborn-org/Skyborn"
name: "Skyborn"
description: "Pure-Python atmospheric & climate science toolkit powered by Pure-Rust numerical, spherical harmonic, and plotting backends"
readmeQualityOk: true
url: "https://github.com/skyborn-org/Skyborn"
homepage: "https://skyborn.readthedocs.io/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["atmospheric-science", "physics", "meteorology", "meteorology-library", "climate-change", "climate", "statistical-analysis", "python", "climate-science", "earth-science"]
stars: 63
forks: 6
openIssues: 5
closedIssues: 1
watchers: 4
contributors: 6
recentReleases: 0
createdAt: "2024-08-02T15:34:16Z"
lastCommitAt: "2026-12-01T11:58:37Z"
lastReleaseAt: "2025-08-08T18:50:56Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 76
undervaluedScore: 45
maintainers: ["QianyeSu", "dependabot[bot]", "decadeneo"]
openGraphImageUrl: "https://opengraph.githubassets.com/fe9db9c3f1e5e16e0793addf464af0375e55a6414334e8d6b5c178aea0f8d74a/skyborn-org/Skyborn"
discussionCount: 2
---

## Architecture & Platform Support

**Skyborn** is a pure-Python orchestration toolkit (`py3-none-any` wheel, built with `hatchling`) powered by self-contained **Pure-Rust** compiled backend packages:

| Package | Latest | Role | Key Capabilities |
| :--- | :---: | :--- | :--- |
| **[`skyborn-backend`](https://github.com/skyborn-org/skyborn-backend)** | [](https://pypi.org/project/skyborn-backend/) | Computational kernels (`_backend_rs`, PyO3 + Rayon) | Mann-Kendall &amp; Theil-Sen batch, GPI / CAPE / DCAPE / SRH, Poisson &amp; `SphericalPlan` gridfill, hybrid-to-pressure &amp; bilinear/conservative regridding, Eady growth rate, Lanczos filter, Liang/Granger causality |
| **[`skyborn-spharm`](https://github.com/skyborn-org/skyborn-spharm)** | [](https://pypi.org/project/skyborn-spharm/) | Spherical harmonic transforms (`_spharm_rs`, `faer` + `rustfft`) | Zero-copy C-order &amp; South-to-North (`S2N`) transforms, native `float32`/`float64`, ultra-high-res `F480` (`960×1920`), packed reduced Gaussian grids (`O80`–`O1280`), drop-in `pyspharm` &amp; `VectorWind` compatibility |
