---
repo: "pangenome/impg"
name: "impg"
description: "implicit pangenome graph"
readmeQualityOk: true
url: "https://github.com/pangenome/impg"
language: "Rust"
languages: ["Rust"]
languagePcts: [76]
stars: 114
forks: 17
openIssues: 1
closedIssues: 15
watchers: 7
contributors: 11
recentReleases: 0
createdAt: "2024-02-09T22:50:23Z"
lastCommitAt: "2026-12-04T20:28:56Z"
lastReleaseAt: "2026-01-16T19:04:47Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 98
undervaluedScore: 46
maintainers: ["AndreaGuarracino", "ekg"]
openGraphImageUrl: "https://opengraph.githubassets.com/e9cb2102f990f0bb5088527b7a309a6a36c120f3da73d2534cb676e465ceb454/pangenome/impg"
---

# impg: implicit pangenome graph

## Why impg?

Studying variation at specific loci across populations or species usually
means either building an expensive whole-genome graph or falling back to
a single reference. `impg` takes a third path: it treats all-vs-all
pairwise alignments as an *implicit pangenome graph* and projects
target ranges through the alignment network to extract only the
homologous sequences you need. Query regions across hundreds of
genomes in seconds, walk transitive alignments, partition a cohort into
comparable loci, refine regions to maximize sample support — all
without ever materializing a graph structure.

## What does it do?

At its core, `impg` lifts ranges from a target sequence (the reference
in a given alignment) into the queries aligned onto it. It outputs
BED / BEDPE / PAF — ready to feed FASTA extraction, multiple sequence
alignment, or a graph builder like `pggb` or `minigraph-cactus` — and
can also emit GFA directly by chaining sweepga + seqwish + smoothxg-style
smoothing.
