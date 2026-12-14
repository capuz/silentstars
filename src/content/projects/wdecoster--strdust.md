---
repo: "wdecoster/STRdust"
name: "STRdust"
description: "Tandem repeat genotyping from long reads"
readmeQualityOk: true
url: "https://github.com/wdecoster/STRdust"
language: "Rust"
languages: ["Rust"]
languagePcts: [78]
stars: 28
forks: 3
openIssues: 1
closedIssues: 24
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2022-01-25T20:57:09Z"
lastCommitAt: "2026-12-14T19:56:04Z"
lastReleaseAt: "2026-09-13T18:39:59Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 94
undervaluedScore: 56
maintainers: ["wdecoster"]
openGraphImageUrl: "https://opengraph.githubassets.com/1bba19c3b4b95dd5114125e523491f4bcd44524a4e2f439a8d74687b94aa52ed/wdecoster/STRdust"
---

# STRdust

STRdust is a tandem repeat genotyper for long reads, returning the repeat length and sequence in VCF format. STRdust performs realignment of reads overlapping with a repeat locus to an artificial reference sequence from which the repeat was removed. STRdust was developed while investigating the [pathogenic GOLGA8A repeat expansion](https://www.nature.com/articles/s41588-026-02537-7), and as such was not primarily intended as a general-purpose tandem repeat genotyper. This is reflected by [a benchmark of repeat genotypers](https://www.biorxiv.org/content/10.64898/2026.02.28.708646v1), where STRdust v0.16.0 performs the best of the tested tools on the detection of pathogenic alleles, but less so in the nucleotide-level precision of repeat lengths without expansion.

## Usage

### Installation

Preferably, for most users, download a ready-to-use binary for your system to add directory on your $PATH from the [releases](https://github.com/wdecoster/STRdust/releases).  
You may have to change the file permissions to execute it with `chmod +x STRdust`

Alternatively, you can install the tool using cargo:
