---
repo: "bertis-informatics/delpi"
name: "delpi"
description: "DelPi: Deep Learning-based Peptide Identification Search Engine"
readmeQualityOk: true
url: "https://github.com/bertis-informatics/delpi"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["mass-spectrometry", "peptide-identification", "proteomics", "representation-learning"]
stars: 12
forks: 1
openIssues: 1
closedIssues: 0
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2025-12-11T08:46:54Z"
lastCommitAt: "2026-12-04T04:37:34Z"
lastReleaseAt: "2026-06-11T09:01:41Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 77
undervaluedScore: 52
maintainers: ["Jungkap"]
openGraphImageUrl: "https://opengraph.githubassets.com/966b42e99b929a0fec890f4e687c00246b7966ad0e2afef6973d2430b4fb6d2e/bertis-informatics/delpi"
---

# DelPi

DelPi is an open-source (MIT) search engine that identifies peptides in DIA and DDA mass spectrometry data. For each candidate peptide, DelPi pairs the expected precursor and fragment peaks with the peaks observed across neighboring scans, and a Transformer encoder scores this Peptide–Multi-Spectra Match (PmSM).

## Key features

- **Representation learning:** The encoder learned to score candidates directly from spectral peaks, without handcrafted features.
- **One encoder for DIA and DDA:** The same trained encoder searches both acquisition modes, with no fine-tuning for new datasets.
- **Sensitive and fast:** In our DIA and DDA benchmarks, DelPi identified more precursors and peptides at 1% FDR than state-of-the-art search engines in nearly every comparison. On a single consumer-grade GPU (RTX 4090), it searches a 25-min-gradient DIA run (human sample, Orbitrap Astral) in about 10 min and a CPTAC DDA run in under 2 min.
- **Library-free and easy to run:** DelPi builds an in silico spectral library from a FASTA file, supports common UniMod modifications, and runs from a Windows GUI or the command line.
