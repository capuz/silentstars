---
repo: "hivdb/post-align"
name: "post-align"
description: "A post alignment toolkit for refining pairwise/multiple alignment sequences."
readmeQualityOk: true
url: "https://github.com/hivdb/post-align"
language: "Python"
languages: ["Python"]
languagePcts: [98]
stars: 6
forks: 1
openIssues: 3
closedIssues: 3
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2020-10-15T17:48:22Z"
lastCommitAt: "2026-12-29T22:53:38Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 90
undervaluedScore: 36
maintainers: ["philiptzou"]
openGraphImageUrl: "https://opengraph.githubassets.com/b596177afe8f364c7922247d39a2545fee76645a9896f05bc99f5c63ae536f5f/hivdb/post-align"
---

# post-align

A post alignment toolkit for refining pairwise/multiple alignment sequences.

## Installation

```bash
pip install post-align
```

Needs Python 3.11 or later, on Linux (glibc or Alpine), macOS or Windows. Aligning
sequences that are not aligned yet (`-f MINIMAP2`) also needs
[minimap2](https://github.com/lh3/minimap2) on the `PATH`.

minimap2 publishes no Windows program, but its source compiles on Windows with
MinGW-w64 (`make CC=gcc`) and gives the same alignments as on Linux.

## Features

### Codon alignment

Realigns gaps within coding regions to respect codon boundaries, improving
downstream translation and mutation calling accuracy.

### Adjust gap placement

Repositions gaps to maximize BLOSUM62 amino-acid similarity scores, using
configurable gap placement scoring.

### Generate paired codon / mutation report

### Codon-align NGS short reads

The same codon alignment runs on every read of a SAM file. Reads, gaps and
options are handled by the same Rust code as complete sequences:
