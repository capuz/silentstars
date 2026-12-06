---
repo: "CompOmics/MuMDIA"
name: "MuMDIA"
description: "MuMDIA a data-independent-acquisition (DIA) proteomics search engine."
readmeQualityOk: true
url: "https://github.com/CompOmics/MuMDIA"
language: "Rust"
languages: ["Rust"]
languagePcts: [81]
topics: ["bioinformatics", "dia", "mass-spectrometry", "proteomics", "rust"]
stars: 6
forks: 1
openIssues: 2
closedIssues: 59
watchers: 7
contributors: 8
recentReleases: 9
createdAt: "2024-08-28T11:23:48Z"
lastCommitAt: "2026-12-06T12:26:22Z"
lastReleaseAt: "2026-10-22T08:31:32Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 79
maintainers: ["RobbinBouwmeester"]
openGraphImageUrl: "https://opengraph.githubassets.com/25898d2b4fd72651ac7186cf578f518c25df7094002be19adc8b0e35fbfdf679/CompOmics/MuMDIA"
---

# MuMDIA

MuMDIA is a search engine for data-independent acquisition (DIA) proteomics, written in
Rust. It reads Orbitrap and Astral `mzML` and Bruker diaPASEF `.d` files (natively, with
ion mobility), searches them against an in-silico FASTA digest or an imported predicted
spectral library, and reports peptides and protein groups under target-decoy FDR control
with label-free quantities. Optional Python sidecars add machine-learning components:
DeepLC retention time, MS2PIP, AlphaPeptDeep and IM2Deep predictions, and a PyTorch or
mokapot rescorer. A desktop application wraps the engine for users who prefer not to use a
terminal.

The engine is validated on public DIA data with entrapment experiments. The command line,
configuration and artifact formats can still change between minor versions.

## What it does

One binary with one subcommand per stage. Each stage also runs standalone on the outputs
of the previous one.
