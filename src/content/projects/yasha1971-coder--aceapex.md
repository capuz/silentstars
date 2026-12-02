---
repo: "yasha1971-coder/aceapex"
name: "aceapex"
description: "parallel LZ77 with absolute back-references. independent blocks, multithread and GPU decode. in lzbench"
readmeQualityOk: true
url: "https://github.com/yasha1971-coder/aceapex"
language: "C++"
languages: ["C++", "Cuda"]
languagePcts: [54, 25]
topics: ["compression", "cpp", "high-performance", "lossless", "lz77", "lzbench", "parallel", "cuda", "fastq", "genomics"]
stars: 7
forks: 0
openIssues: 1
closedIssues: 2
watchers: 0
contributors: 2
recentReleases: 3
createdAt: "2026-03-27T11:21:29Z"
lastCommitAt: "2026-12-01T23:58:33Z"
lastReleaseAt: "2026-09-30T12:00:11Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 92
undervaluedScore: 63
maintainers: ["yasha1971-coder"]
openGraphImageUrl: "https://opengraph.githubassets.com/614df8ac42d5fb7969a63929c6b0fd9219853485a9d80067704f035050f3df42/yasha1971-coder/aceapex"
fundingLinks: ["GITHUB:https://github.com/yasha1971-coder"]
discussionCount: 0
---

# ACEAPEX

**A parallel LZ77 codec that resolves every back-reference to an absolute position at encode time — so any region decodes on the GPU without touching the rest of the file.**

Full device-resident GPU decode pipeline. Position-invariant random access on genomic data.

*Historical card: pod run 2026-09-27, commit a833414 (before v2.1.0), NVIDIA H100 80GB HBM3 (RunPod), libzstd 1.4.8
([results/pod-2026-09-27.json](https://github.com/yasha1971-coder/aceapex/blob/HEAD/results/pod-2026-09-27.json)); not re-measured on 2.6.3.*

**Every number on that card has a judge. One command runs them all:**

    make test && ./verify.sh
