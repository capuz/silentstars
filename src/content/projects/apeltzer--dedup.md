---
repo: "apeltzer/DeDup"
name: "DeDup"
description: "A merged read deduplication tool capable to perform merged read deduplication on single end data."
readmeQualityOk: true
url: "https://github.com/apeltzer/DeDup"
language: "Java"
languages: ["Java"]
languagePcts: [100]
stars: 15
forks: 8
openIssues: 1
closedIssues: 25
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2016-03-03T14:07:05Z"
lastCommitAt: "2026-12-11T19:57:45Z"
lastReleaseAt: "2020-05-05T21:36:30Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 99
undervaluedScore: 67
maintainers: ["apeltzer"]
openGraphImageUrl: "https://opengraph.githubassets.com/51cea808ac64666ea037d69afe2b4ed773b801b8cad7bddb869b6985e6906575/apeltzer/DeDup"
---

# DeDup
A merged read deduplication tool capable to perform merged read deduplication on paired-end sequencing data of BAM, SAM or CRAM files. 

Author: Alexander Peltzer <alexander.peltzer@uni-tuebingen.de>

###### Method
This DeDup tool is a PCR duplicate removal tool of paired-end and merged sequenced data designed for ultra-short DNA (e.g. ancient DNA).

The basic concept is that when dealing with ultra-short DNA, with typical sequencing chemistry cycles, you will sequence the entire molecule and therefore find both ends. 

Compared to typical deduplication tools, that only look for reads with the same starting position at the 5' end of a read, DeDup will remove 'true' duplicates using BOTH (5' and 3') ends of the reads. This can help increase coverage in low-preservation samples such used in ancient DNA by being more exact as to what are duplicates or not.

While the DeDup tool is designed to work primarily with merged reads, it can also account for additional unmerged reads in the same library. DeDup expects the different kinds of reads to have read names that begin with one of the following prefixes:

- `F_`
- `R_`
- `M_`
