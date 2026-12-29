---
repo: "yukaiquan/gatk-rs"
name: "gatk-rs"
description: "Independent experimental Rust compatibility implementation targeting GATK 4.7.0.0; partial functionality with differential tests."
readmeQualityOk: true
url: "https://github.com/yukaiquan/gatk-rs"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [62, 38]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-11-18T15:36:50Z"
lastCommitAt: "2026-12-29T00:14:13Z"
lastReleaseAt: "2026-12-27T07:07:13Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 50
maintainers: ["claude", "yukaiquan"]
openGraphImageUrl: "https://opengraph.githubassets.com/b91d6bc3a06c54fcbe59decf55d917e4445afd129b937ac683312a182b0cb9c9/yukaiquan/gatk-rs"
---

`gatkrs` takes the BAM or CRAM files of your samples to one joint VCF, and writes the same variant records as **GATK 4.7.0.0** on everything compared so far. It is a single file for Linux, macOS and Windows, needs no Java, and was about 3 times as fast as GATK on eight real plant samples.

## Strictly aligned with GATK

For everything in this table, the output of `gatkrs` was compared with GATK 4.7.0.0 line by line. Differences found on the way are fixed, and since then no record or line differs. Some of these commands refuse unusual input that GATK accepts; they then stop with an error.
