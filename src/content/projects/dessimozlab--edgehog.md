---
repo: "DessimozLab/edgehog"
name: "edgehog"
description: "Infering ancestral synteny with hierarchical orthologous groups"
readmeQualityOk: true
url: "https://github.com/DessimozLab/edgehog"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 41
forks: 4
openIssues: 2
closedIssues: 13
watchers: 5
contributors: 9
recentReleases: 2
createdAt: "2023-04-12T12:08:28Z"
lastCommitAt: "2026-12-17T10:25:41Z"
lastReleaseAt: "2026-11-13T14:27:23Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 86
undervaluedScore: 58
maintainers: ["alpae", "dependabot[bot]", "natashaglover"]
openGraphImageUrl: "https://opengraph.githubassets.com/5553b74d18c7f9f344b95ac09c13f5c09174abfc588374e4d4c97c4bf5480a05/DessimozLab/edgehog"
---

# edgeHOG

## Contents

- [Overview](#overview)
- [System Requirements](#system-requirements)
- [Installation Guide](#installation)
- [Demo](#demo)
- [Results](#results)
- [License](https://github.com/DessimozLab/edgehog/blob/HEAD/LICENSE.txt)
- [Issues](https://github.com/dessimozlab/edgehog/issues)

## Overview

```edgeHOG``` is a tool to infer the gene order of each ancestor in a species phylogeny. As such, ```edgeHOG``` enables both to explore ancestral microsyntenies (local scale) and to reconstruct ancestral contigs of genes (global scale). 

```edgeHOG``` relies on objects called HOGs (Hierarchical Groups of Orthologs) to model gene lineages and ancestral gene content. Basically, genes that belong to the same HOG across extant genomes are inferred to have descended from the same common ancestral gene in the common ancestor of these genomes. Accordingly, adjacencies between extant genes can be converted to edges between HOGs, which enables parsimonious ancestral gene order inferences.
