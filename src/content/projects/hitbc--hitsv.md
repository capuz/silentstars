---
repo: "hitbc/HitSV"
name: "HitSV"
description: "HitSV: Maximizing discovery of structural variants across sequencing technologies"
readmeQualityOk: true
url: "https://github.com/hitbc/HitSV"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
topics: ["variants-calling"]
stars: 54
forks: 5
openIssues: 1
closedIssues: 7
watchers: 3
contributors: 4
recentReleases: 1
createdAt: "2025-02-06T02:53:28Z"
lastCommitAt: "2026-12-22T08:53:57Z"
lastReleaseAt: "2026-12-22T08:37:05Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 74
undervaluedScore: 39
maintainers: ["FengheLi"]
openGraphImageUrl: "https://opengraph.githubassets.com/3fb8e5ff89a183a3d9eed63db8c093bf86eff01c62a6efe51abe457af79caf19/hitbc/HitSV"
---

# Structural variant detection across sequencing technologies (HitSV)

HitSV detects and genotypes germline structural variants (SVs) from long reads, paired short reads, genome assemblies or a combination of long and short reads. It uses local assembly to reconstruct variant alleles, including inserted sequences, and can export local haplotypes for population studies of complex SVs.

**30× PacBio HiFi in under 4 minutes on 8 CPU cores.** In the HG002 whole-genome benchmark, the pre-release Rust caller for HitSV 3.0.0 detected and genotyped SVs from aligned reads in **197.8 seconds** with **3.15 GiB** peak RSS.

HitSV 3.0.0 processes chromosomes in parallel and writes one VCF in reference order. Run the whole genome with up to eight workers.

```bash
hitsv call -r ref.fa -l sample.hifi.bam -p HIFI -t 8 -o sample.vcf.gz
```

### What's new in 3.0.0

**Whole-genome runtime on 8 CPU cores.** Calling took **3 min 18 s for 30× HiFi** and **5 min 2 s for 30× ONT**. Both hybrid runs finished calling in about six minutes. The HG002 benchmark used aligned reads and the pre-release Rust caller.
