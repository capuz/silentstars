---
repo: "adamyhe/pydreg"
name: "pydreg"
description: "pydreg: a fast Python package for identifying active cis-regulatory elements from nascent transcription"
readmeQualityOk: true
url: "https://github.com/adamyhe/pydreg"
language: "Python"
languages: ["Python"]
languagePcts: [92]
stars: 8
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-07-10T00:49:06Z"
lastCommitAt: "2026-12-12T18:43:15Z"
lastReleaseAt: "2026-07-26T06:02:14Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 41
maintainers: ["adamyhe"]
openGraphImageUrl: "https://opengraph.githubassets.com/5db9763e49882490b8a3f4dad49b30f37a921059855e1d5e5c49894c064bcf29/adamyhe/pydreg"
---

# pydreg

An accelerated Python port of [dREG](https://github.com/Danko-Lab/dREG) (Danko Lab) — detects active transcriptional regulatory elements (promoters and enhancers) from PRO-seq/GRO-seq nascent-transcription data.

Given a pair of strand-specific bigWig files, pydreg scores every informative genomic position with a pretrained SVR model, then calls significant peaks with FDR control, mirroring the original R package's recommended `run_dREG.R` pipeline end to end.

## Performance

pydreg is substantially faster and less memory demanding than dREG. On an NVIDIA Titan Xp and 16 CPU cores, across 12 real PRO-seq/GRO-seq/ChRO-seq libraries we see a median 6.14x walltime speedup (range 5.77x-6.44x) and a median 9.64x reduction in peak RSS (range 6.32x-10.62x):

Peak calls from pydreg agree with official dREG peak calls at a median 0.99973 Jaccard index (range 0.99841-0.99994) across the same 12 libraries.

Timings on other NVIDIA GPUs and Apple Silicon, with and without `--tf32`, are in [`docs/OPTIMIZATION.md`](https://github.com/adamyhe/pydreg/blob/HEAD/docs/OPTIMIZATION.md#other-hardware).
