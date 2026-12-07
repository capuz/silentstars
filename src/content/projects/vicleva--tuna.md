---
repo: "vicLeva/tuna"
name: "tuna"
description: "A fast k-mer counter based on cache-friendly hashing"
readmeQualityOk: true
url: "https://github.com/vicLeva/tuna"
language: "C++"
languages: ["C++", "C"]
languagePcts: [60, 24]
stars: 24
forks: 3
openIssues: 2
closedIssues: 1
watchers: 1
contributors: 5
recentReleases: 3
createdAt: "2026-03-25T15:44:03Z"
lastCommitAt: "2026-12-07T12:34:54Z"
lastReleaseAt: "2026-11-05T13:29:34Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 83
undervaluedScore: 48
maintainers: ["vicLeva", "rob-p", "jermp"]
openGraphImageUrl: "https://opengraph.githubassets.com/5c73d710acdc30aa7030f0158b9eb3f0d2a6ff63a7eca10a4506a15d0d98cb0c/vicLeva/tuna"
---

**Tuna** is a fast, streaming k-mer counter for FASTA/FASTQ input.
It partitions minimizer superkmers, then counts them with a partition-local
canonical rolling-hash table, keeping memory usage low and throughput high.

It uses [unordered_dense](https://github.com/martinus/unordered_dense) as its streaming k-mer hash table.
Phase 1 parsing uses a C++ port of [helicase](https://github.com/imartayan/helicase) (FASTX parser), and minimizers are computed with a two-stack sliding-window minimum over canonical m-mers, under a regular random minimizer scheme.

---

## Table of contents

- [How it works](#how-it-works)
- [Dependencies](#dependencies)
- [Installation](#installation)
  - [Choosing m](#choosing-m)
  - [k range and compile-time specialisation](#k-range-and-compile-time-specialisation)
- [Usage](#usage)
- [Output format](#output-format)
  - [TSV (default)](#tsv-default)
  - [KFF binary](#kff-binary--kff-or-kff-extension)
- [C++ library API](#c-library-api)
- [Benchmarks](#benchmarks)
  - [Datasets](#datasets)
  - [Reproducing](#reproducing)
  - [Results](#results)

---
