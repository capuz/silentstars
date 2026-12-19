---
repo: "GeiserX/OwnGenome"
name: "OwnGenome"
description: "Whole genome sequencing analysis pipeline for consumer hardware. 100% local, Docker-powered, free and open source."
readmeQualityOk: true
url: "https://github.com/GeiserX/OwnGenome"
homepage: "https://geiserx.github.io/OwnGenome/"
language: "Rust"
languages: ["Rust", "HTML"]
languagePcts: [51, 27]
topics: ["bioinformatics", "deepvariant", "docker", "genomics", "grch38", "personal-genomics", "pharmacogenomics", "structural-variants", "variant-calling", "wgs"]
stars: 36
forks: 6
openIssues: 22
closedIssues: 16
watchers: 1
contributors: 4
recentReleases: 4
createdAt: "2026-03-30T10:08:43Z"
lastCommitAt: "2026-12-19T15:49:03Z"
lastReleaseAt: "2026-10-01T23:51:42Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 79
undervaluedScore: 50
maintainers: ["GeiserX"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1196042440/5e34b431-f6f9-44e7-8529-e4bd0eac933c"
fundingLinks: ["GITHUB:https://github.com/GeiserX", "BUY_ME_A_COFFEE:https://buymeacoffee.com/geiser", "THANKS_DEV:https://thanks.dev/u/gh/geiserx"]
---

OwnGenome was called Personal-Genome-Pipeline until November 2026.

  No cloud accounts, no subscriptions, no bioinformatics degree required.

This pipeline takes raw sequencing data (FASTQ/BAM/VCF) from any vendor and runs the [analysis steps of a default run](https://geiserx.github.io/OwnGenome/pipeline-overview/#what-a-default-run-covers) to produce a full genomic profile: variant calling, pharmacogenomics, structural variants, cancer predisposition screening, polygenic risk scores, ancestry estimation, relative telomere content, mitochondrial analysis, and more. Everything runs locally in Docker containers, each with a hard memory limit.

**Time:** about 21 h per sample from FASTQ on a 16-thread server, measured; plan for more than a day on 8 CPUs ([runtime](https://geiserx.github.io/OwnGenome/hardware-requirements/#runtime-per-step)) | **Disk:** 500 GB per sample from a BAM, about 700 GB from FASTQ | **Cost:** Free (you just need your data)
