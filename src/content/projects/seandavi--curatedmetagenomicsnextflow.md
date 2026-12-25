---
repo: "seandavi/curatedMetagenomicsNextflow"
name: "curatedMetagenomicsNextflow"
description: "Curated Metagenomics Data Nextflow workflows"
readmeQualityOk: true
url: "https://github.com/seandavi/curatedMetagenomicsNextflow"
language: "Nextflow"
languages: ["Nextflow"]
languagePcts: [78]
topics: ["bioinformatics", "metagenomics", "nextflow", "r01ca230551"]
stars: 11
forks: 8
openIssues: 25
closedIssues: 45
watchers: 5
contributors: 7
recentReleases: 2
createdAt: "2020-06-23T16:28:03Z"
lastCommitAt: "2026-12-25T03:51:32Z"
lastReleaseAt: "2026-10-16T02:20:13Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "fork_magnet"]
healthScore: 80
undervaluedScore: 72
maintainers: ["seandavi", "lwaldron"]
openGraphImageUrl: "https://opengraph.githubassets.com/baeaf37f16b021bce2f8a9f83bf9a5df6bcf3254ba28448d17f1d2274f8ff919/seandavi/curatedMetagenomicsNextflow"
---

# Curated Metagenomics NextFlow Pipeline

A NextFlow pipeline for processing metagenomics data, implementing the curatedMetagenomics workflow.

## Overview

This pipeline processes raw sequencing data through multiple steps:
1. FASTQ extraction with `fasterq-dump`
2. Quality control with `KneadData` (plus FastQC on the decontaminated reads, optional)
3. Rarefaction to 1 M reads with `seqtk sample` (optional, enabled by default)
4. Taxonomic profiling with `MetaPhlAn` — run on both the full and rarefied reads in parallel
5. Complementary read-based taxonomic profiling with `Kraken2` + `Bracken` (optional, both branches)
6. Antimicrobial-resistance profiling with `KMA` against `CARD` (optional, both branches)
7. Functional profiling with `HUMAnN` (optional, uses full-depth reads)

Each sample also gets a `manifest.json` (provenance + read accounting) and a
`MARK_COMPLETE` sentinel once all enabled branches finish.
