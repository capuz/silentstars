---
repo: "openvax/vaxrank"
name: "vaxrank"
description: "Ranked vaccine peptides for personalized cancer immunotherapy"
readmeQualityOk: true
url: "https://github.com/openvax/vaxrank"
language: "Python"
languages: ["Python"]
languagePcts: [96]
stars: 70
forks: 33
openIssues: 51
closedIssues: 700
watchers: 7
contributors: 6
recentReleases: 3
createdAt: "2016-05-02T17:32:56Z"
lastCommitAt: "2026-12-27T17:25:23Z"
lastReleaseAt: "2026-10-30T04:30:59Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 98
undervaluedScore: 58
maintainers: ["iskandr"]
openGraphImageUrl: "https://opengraph.githubassets.com/b6239874c53fbf0cd53875b8c86dcfcac9e9fbb20e7d41556763ff0e27f73269/openvax/vaxrank"
---

# Vaxrank

Vaxrank selects mutated protein fragments for personalized therapeutic cancer
vaccines. It is the antigen ranking and vaccine design layer of the
[OpenVax](https://www.openvax.org/) stack:
[Varcode](https://github.com/openvax/varcode) annotates somatic variants,
[Isovar](https://github.com/openvax/isovar) assembles mutant protein sequence
from tumor RNA, and [Topiary](https://github.com/openvax/topiary) with
[MHCtools](https://github.com/openvax/mhctools) predicts and ranks MHC ligands.

Given somatic variants, tumor RNA-seq alignments, and MHC alleles, or
previously scored candidate epitopes, Vaxrank writes ranked antigen windows,
peptide or mRNA construct files, and reports for reviewing the evidence behind
each design. Unified mutation, cancer-testis antigen (CTA), and viral workflows
and expanded peptide/mRNA designs are experimental.

## Install

Requires Python 3.11 or newer. Install Vaxrank and an
[Ensembl](https://www.ensembl.org/) reference matching the genome your variants
were called against:

```sh
pip install vaxrank
pyensembl install --release 113 --species human
```
