---
repo: "wu-yc/scMetabolism"
name: "scMetabolism"
description: "Quantifying metabolism activity at the single-cell resolution"
readmeQualityOk: true
url: "https://github.com/wu-yc/scMetabolism"
language: "R"
languages: ["R"]
languagePcts: [100]
stars: 208
forks: 51
openIssues: 24
closedIssues: 18
watchers: 3
contributors: 4
recentReleases: 0
createdAt: "2020-12-06T10:27:00Z"
lastCommitAt: "2026-12-27T12:45:03Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 64
undervaluedScore: 23
maintainers: ["claude", "PhoenixEmik", "wu-yc"]
openGraphImageUrl: "https://opengraph.githubassets.com/264bde99fb7d34bde9286d2107c310e74b7a883aee73c27ab68732e6b926fe1d/wu-yc/scMetabolism"
---

# scMetabolism
🤖 We're still cooking — Stay tuned! 🤖

⭐ Give us a star if you like it! ⭐

`scMetabolism` is a R package for quantifying metabolism activity at the single-cell resolution

## Install

`AUCell` comes from Bioconductor and `VISION` comes from GitHub:

    install.packages(c("BiocManager", "remotes"))
    BiocManager::install("AUCell")
    remotes::install_github("YosefLab/VISION@v3.0.2")
    remotes::install_github("wu-yc/scMetabolism")

The methods `ssGSEA` and `GSVA` also need the `GSVA` package:

    BiocManager::install("GSVA")

On Linux, `GSVA` also needs the ImageMagick library, on Ubuntu `sudo apt-get install libmagick++-dev`.

See [NEWS.md](https://github.com/wu-yc/scMetabolism/blob/HEAD/NEWS.md) for what changed in each version.

### Tested versions

| | R | Seurat | SeuratObject | VISION | AUCell | GSVA |
|---|---|---|---|---|---|---|
| All methods, on Windows and macOS | 4.6.2 | 6.0.1 | 5.4.0 | 3.0.2 | 1.34.0 | 2.6.15 |
| All methods, on Linux | 4.6.2 | 6.0.1 | 5.4.0 | 3.0.2 | 1.34.0 | 3.0.14 |
| All methods, on Linux | 4.5.3 | 5.5.1 | 5.4.0 | 3.0.2 | 1.32.0 | 2.4.9 |
| `VISION` and plots only, on Linux | 4.3.3 | 4.4.0 | 4.1.4 | 3.0.2 | | |
