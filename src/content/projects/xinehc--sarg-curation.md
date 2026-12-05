---
repo: "xinehc/sarg-curation"
name: "sarg-curation"
description: "SARG+: a manually curated database of antibiotic resistance genes"
readmeQualityOk: true
url: "https://github.com/xinehc/sarg-curation"
language: "Jupyter Notebook"
languages: ["Jupyter Notebook"]
languagePcts: [100]
topics: ["antibiotic-resistance-gene"]
stars: 7
forks: 1
openIssues: 3
closedIssues: 2
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2024-04-24T03:41:33Z"
lastCommitAt: "2026-12-05T12:26:31Z"
lastReleaseAt: "2026-05-25T06:39:59Z"
status: "thriving"
tags: []
healthScore: 78
undervaluedScore: 34
maintainers: ["xinehc"]
openGraphImageUrl: "https://opengraph.githubassets.com/7b8c1820b734491b3eddb1bc5336d38c16c142c7bd4e7a09657b32ba65232fb8/xinehc/sarg-curation"
---

# SARG+

## Introduction

SARG+ is a manually curated database of Antibiotic Resistance Genes (ARGs), designed to enhance read-based environmental surveillance at species-level resolution. It extends existing databases ([NDARO](https://www.ncbi.nlm.nih.gov/pathogens/antimicrobial-resistance/), [CARD](https://card.mcmaster.ca/), and [SARG](https://smile.hku.hk/ARGs/Indexing)) by incorporating a comprehensive collection of protein sequences from RefSeq that are annotated through the same evidence (BlastRules or Hidden Markov Models provided by the NCBI Prokaryotic Genome Annotation Pipeline, [PGAP](https://github.com/ncbi/pgap)) as experimentally validated ARGs. This expansion addresses the limitations of existing databases, which often include only a single or a few representative sequences per ARG, and allows for the use of more stringent cutoffs while maintaining sensitivity.

**SARG+** ([sarg.fa](https://github.com/xinehc/sarg-curation/blob/master/sarg.fa)) consists of two components:
