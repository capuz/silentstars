---
repo: "apriha/snps"
name: "snps"
description: "tools for reading, writing, generating, merging, and remapping SNPs"
readmeQualityOk: true
url: "https://github.com/apriha/snps"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["snps", "dna", "chromosomes", "bioinformatics", "vcf"]
stars: 118
forks: 20
openIssues: 19
closedIssues: 42
watchers: 3
contributors: 15
recentReleases: 0
createdAt: "2019-06-09T22:27:46Z"
lastCommitAt: "2026-12-07T14:01:58Z"
lastReleaseAt: "2019-11-15T06:09:41Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 78
undervaluedScore: 42
maintainers: ["apriha", "teepean", "chenyangsu"]
openGraphImageUrl: "https://opengraph.githubassets.com/ee262e236b66f0aad30d88622c09456f78c479fdde9f6b77be29e7a0aa9094f7/apriha/snps"
---

# snps

tools for reading, writing, generating, merging, and remapping SNPs 🧬

*`snps` strives to be an easy-to-use and accessible open-source library for working with
genotype data*

## Features

### Input / Output

- Read raw data (genotype) files from a variety of direct-to-consumer (DTC) DNA testing
  sources with a [SNPs](https://snps.readthedocs.io/en/stable/snps.html#snps.snps.SNPs)
  object
- Read and write VCF files (e.g., convert [23andMe](https://www.23andme.com) to VCF)
- Merge raw data files from different DNA tests, identifying discrepant SNPs in the process
- Read data in a variety of formats (e.g., files, bytes, compressed with `gzip`, `bzip2`, or `zip`)
- Handle several variations of file types, historically validated using
  data from [openSNP](https://opensnp.org)
- Generate synthetic genotype data for testing and examples

### Build / Assembly Detection and Remapping

- Detect the build / assembly of SNPs (supports builds 36, 37, and 38)
- Remap SNPs between builds / assemblies
