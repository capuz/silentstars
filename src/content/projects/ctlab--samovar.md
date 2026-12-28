---
repo: "ctlab/samovar"
name: "samovar"
description: "Benchmark & ensemble metagenome taxonomic profiling"
readmeQualityOk: true
url: "https://github.com/ctlab/samovar"
language: "Python"
languages: ["Python"]
languagePcts: [94]
topics: ["metagenomics"]
stars: 8
forks: 1
openIssues: 0
closedIssues: 2
watchers: 2
contributors: 8
recentReleases: 0
createdAt: "2024-01-11T13:02:31Z"
lastCommitAt: "2026-12-28T14:30:08Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 100
undervaluedScore: 75
maintainers: ["dsmutin", "head-ease08"]
openGraphImageUrl: "https://opengraph.githubassets.com/0441b71af139884afeda4e19c15b1406d1cc8e80efc6d8776849b025df4b6d5a/ctlab/samovar"
---

# SAMOVAR <img src="https://raw.githubusercontent.com/ctlab/samovar/HEAD/data/img/logos/logo_stable.png" align="right" width="100" alt="SAMOVAR logo">

**SAMOVAR helps you choose a metagenomic classifier or reference database for your sample. It can also combine predictions from several classifiers.**

SAMOVAR uses the initial predictions to estimate which organisms are present and in what proportions. It simulates reads from this community and runs the same classifiers again. The known origins of the simulated reads let SAMOVAR score each classifier and train an ensemble to classify the original reads.

## Installation

```bash
git clone --branch 0.17+ https://github.com/ctlab/samovar.git
cd samovar
conda env create -f environment.yml
conda activate samovar
./install.sh ask
```

The [installer](https://github.com/ctlab/samovar/wiki/How-to-install) offers to set up Kraken 2 and Kaiju and run a [small test](https://github.com/ctlab/samovar/blob/HEAD/examples/smoketest/).

## Quick start

Put your FASTQ files in `reads/` and replace the paths below with your [classifier databases](https://github.com/ctlab/samovar/wiki/Built-in-annotators).
