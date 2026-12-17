---
repo: "jiabowang/GbyE"
name: "GbyE"
description: "GbyE: fast GWAS with gene-by-environment (GxE) interaction and multiple-trait models"
readmeQualityOk: true
url: "https://github.com/jiabowang/GbyE"
language: "R"
languages: ["R"]
languagePcts: [100]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2017-11-17T00:12:33Z"
lastCommitAt: "2026-12-17T05:32:33Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 79
undervaluedScore: 42
maintainers: ["jiabowang"]
openGraphImageUrl: "https://opengraph.githubassets.com/0d76a8a7b581f3bd947c21af9e585eae550f42f1f867ce213fd9117d8edf5630/jiabowang/GbyE"
---

# GbyE

**GbyE** is a fast and memory-efficient tool for Genome-Wide Association Study (GWAS) with **gene-by-environment (G×E) interaction** or a **multiple-trait model**.

- Written by **Jiabo Wang**, designed by **Zhiwu Zhang** (Zhengjiang Lab, http://zzlab.net).
- Current release: **v1.1** (update date 2026-12-15).
- Contact: wangjiaboyifeng@163.com

---

## Key features

- **G×E interaction GWAS** and **multiple-trait GWAS** in one tool.
- Simultaneously models relatedness among individuals and correlations among environments/traits.
- **Computationally tractable** on large datasets (millions of individuals × markers × environments).
- Multiple input formats: **PLINK**, **numeric**, **HapMap**, **VCF**, and GbyE's internal **binary**.
- Version **1.1** absorbs the input/output-prefix logic and version reporting from **BLINK 1.5** while preserving the GbyE G×E core.

---

## Installation / build

### macOS

A prebuilt **arm64** executable is provided at `bin/gbye.1.1.mac`. To rebuild from source on macOS (requires the OpenCL framework):

```bash
gcc -O2 -o gbye.1.1.mac src/gbye.1.1.mac.c -lm -framework OpenCL
```
