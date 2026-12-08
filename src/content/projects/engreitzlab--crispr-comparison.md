---
repo: "EngreitzLab/CRISPR_comparison"
name: "CRISPR_comparison"
description: "Snakemake workflow for comparing E-G links to experimental data"
readmeQualityOk: true
url: "https://github.com/EngreitzLab/CRISPR_comparison"
language: "HTML"
languages: ["HTML"]
languagePcts: [86]
stars: 31
forks: 5
openIssues: 1
closedIssues: 2
watchers: 6
contributors: 7
recentReleases: 0
createdAt: "2021-04-20T21:30:08Z"
lastCommitAt: "2026-12-08T17:59:55Z"
lastReleaseAt: "2026-05-27T16:20:23Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 66
undervaluedScore: 29
maintainers: ["argschwind"]
openGraphImageUrl: "https://opengraph.githubassets.com/5c73b54cf3f5dbc0b92d38e067e7903e76e879bde8313d21a090a29a421f20eb/EngreitzLab/CRISPR_comparison"
---

# Benchmark enhancer-gene prediction models against CRISPR data

This workflow is designed to evaluate the performance of an enhancer-gene linking model against
experimental data from CRISPR enhancer screes. It supports the evaluation of multiple predictors
against a single experimental data file. Comparing performance of a single predictor against
multiple experiments currently not supported.

Fundamentally, the idea is to overlap each experimentally tested element-gene-celltype tuple with a
predicted element-gene-cell type tuple. Diagnostic plots such as PR curves are then produced on this
overlapped dataset. Care must be taken when an experimentally tested element overlaps multiple
predicted elements, or when an experimentally tested element does not overlap any predicted
elements. See the configuration section below for how to handle these cases. 

Other notes:

 * There must be both experimental positives and negatives in the experimental data file in order to
 produce PR curves.
 * The code currently overlaps based on gene symbols (not on gene TSS coordinates)
