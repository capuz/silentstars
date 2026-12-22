---
repo: "regulatory-genomics/precellar"
name: "precellar"
description: "Universal Single-Cell Genomics Preprocessing package"
readmeQualityOk: true
url: "https://github.com/regulatory-genomics/precellar"
homepage: "https://lab.kaizhang.org/precellar/"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
stars: 52
forks: 3
openIssues: 1
closedIssues: 6
watchers: 4
contributors: 4
recentReleases: 0
createdAt: "2024-09-07T22:48:36Z"
lastCommitAt: "2026-12-22T12:56:12Z"
lastReleaseAt: "2024-10-03T00:23:11Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 86
undervaluedScore: 37
maintainers: ["kaizhang", "PPSherry", "GilbertHan1011"]
openGraphImageUrl: "https://opengraph.githubassets.com/d43f7d6c2eeb725b89add435b0b5cc7c57a01666fac4279e7fffc8cdeac402d9/regulatory-genomics/precellar"
---

# Universal Single-Cell Genomics Preprocessing package

This tool is an automated pipeline for preprocessing single-cell genomics data.
It is designed to take raw data (fastq files) from a variety of single-cell genomics
platforms and a seqspec file as input, and output a count matrix (RNA) or a fragment file (ATAC)
for downstream analysis. The seqspec files for common platforms can be found here: https://github.com/IGVF/seqspec.

Stereo-seq spatial RNA can use the same pipeline with `modality="spatial"` and
`GeneQuantificationSink(layout=SpatialLayout.stereo_seq(...))`. The initial
CID25/UMI10 profile supports exact chip-mask mapping and bin1/binN raw-count
H5AD output. See [Spatial processing](https://github.com/regulatory-genomics/precellar/blob/HEAD/docs/spatial.md) for supported formats,
coordinate conventions, resource limits, and verification.

In addition to FASTQ, precellar can consume lossless SeqArc archives. SeqArc
archives containing R1/R2 and index reads are declared as grouped seqspec
inputs; see [SeqArc input](https://github.com/regulatory-genomics/precellar/blob/HEAD/seqarc.md) for the supported YAML format and archive
requirements.
