---
repo: "nf-core/magmap"
name: "magmap"
description: "Best-practice analysis pipeline for mapping reads to a (large) collections of genomes"
readmeQualityOk: true
url: "https://github.com/nf-core/magmap"
homepage: "https://nf-co.re/magmap"
language: "Nextflow"
languages: ["Nextflow"]
languagePcts: [98]
topics: ["nextflow", "nf-core", "pipeline", "workflow"]
stars: 14
forks: 7
openIssues: 22
closedIssues: 89
watchers: 159
contributors: 186
recentReleases: 3
createdAt: "2022-09-07T08:56:06Z"
lastCommitAt: "2026-12-16T14:41:14Z"
lastReleaseAt: "2026-12-16T14:41:43Z"
status: "watched"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "community_watch"]
healthScore: 94
undervaluedScore: 51
maintainers: ["erikrikarddaniel", "nf-core-bot", "danilodileo"]
openGraphImageUrl: "https://opengraph.githubassets.com/f455301715516431020236f9ccef372d41acced87b11de55b6768e7fbdb2eb2f/nf-core/magmap"
---

## Introduction

**nf-core/magmap** is a bioinformatics best-practice analysis pipeline that maps reads to (large) collections of genomes.
Its main output are tables with quantification of features (genes) in genomes which can be analyzed in R, Python or by other pipelines such as [**nf-core/differentialabundance**](https://nf-co.re/differentialabundance).
It is mainly meant for metatranscriptomes and metagenomes, but can be used for other types of samples where mapping to contigs is relevant.
The [**nf-core/rnaseq**](https://nf-co.re/rnaseq) pipeline is similar in purpose, but meant for single organisms with reference genomes and annotations, in practice eukaryotic model organisms.

Before running this pipeline, consider running [**nf-core/taxprofiler**](https://nf-co.re/taxprofiler) to get a view of whether the community composition in your samples fit **nf-core/magmap** and its focus on prokaryotic genomes.
