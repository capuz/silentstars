---
repo: "sherrillmix/taxonomizr"
name: "taxonomizr"
description: "Parse NCBI taxonomy and accessions to find taxonomic assignments"
readmeQualityOk: true
url: "https://github.com/sherrillmix/taxonomizr"
language: "R"
languages: ["R"]
languagePcts: [98]
stars: 84
forks: 14
openIssues: 0
closedIssues: 75
watchers: 3
contributors: 1
recentReleases: 0
createdAt: "2016-10-14T13:14:12Z"
lastCommitAt: "2026-12-11T19:57:08Z"
lastReleaseAt: "2025-03-12T21:05:47Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 90
undervaluedScore: 33
maintainers: ["sherrillmix"]
openGraphImageUrl: "https://opengraph.githubassets.com/da248170add8ecb8ad7e5bd0f8b5e66d9e0766a5fb98bad3fce397ca951dc97c/sherrillmix/taxonomizr"
---

# Convert accession numbers to taxonomy

## Introduction

`taxonomizr` provides some simple functions to parse NCBI taxonomy files and accession dumps and efficiently use them to assign [taxonomy](https://www.ncbi.nlm.nih.gov/Taxonomy/taxonomyhome.html/) to accession numbers or taxonomic IDs. This is useful for example to assign taxonomy to BLAST results. This is all done locally after downloading the appropriate files from NCBI using included functions (see [below](#preparation)). 

The major functions are:
 * `prepareDatabase`: download data from NCBI and prepare SQLite database
 * `accessionToTaxa`: convert accession numbers to taxonomic IDs
 * `getTaxonomy`: convert taxonomic IDs to taxonomy
