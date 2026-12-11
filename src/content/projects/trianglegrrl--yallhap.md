---
repo: "trianglegrrl/yallHap"
name: "yallHap"
description: "yallHap: Modern Y-chromosome haplogroup inference with probabilistic scoring and ancient DNA support"
readmeQualityOk: true
url: "https://github.com/trianglegrrl/yallHap"
language: "Python"
languages: ["Python"]
languagePcts: [96]
stars: 6
forks: 2
openIssues: 1
closedIssues: 1
watchers: 1
contributors: 3
recentReleases: 1
createdAt: "2025-12-27T14:08:13Z"
lastCommitAt: "2026-12-11T18:56:24Z"
lastReleaseAt: "2026-12-02T20:39:12Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 87
undervaluedScore: 71
maintainers: ["trianglegrrl"]
openGraphImageUrl: "https://opengraph.githubassets.com/3e0d9012fe9f685a85231ecdc6996b322cc8502eacaed74dd9421fdaadb4224d/trianglegrrl/yallHap"
---

# yallHap

yallHap calls Y-chromosome haplogroups on the YFull tree (about 70,000 haplogroups) from
a VCF or a BAM. It handles modern and ancient DNA, on GRCh37, GRCh38 or T2T-CHM13v2,
with a fast heuristic or a Bayesian engine that gives posteriors. Each result names the
tree release and the checksums of the reference files behind it.

yallHap is one of three tools built for pipelines and AI agents: yallHap calls
Y-chromosome haplogroups, [eveHap](https://github.com/trianglegrrl/eveHap) calls mtDNA
haplogroups, and [popmix](https://github.com/trianglegrrl/popmix) runs population-genetics
analyses such as f-statistics, qpAdm and PCA. Each runs from the command line or from
Python. Each also ships a skill that tells an agent such as Claude Code which command
answers which question. Each tool's test suite runs the skill's examples and checks its
option tables against the command line, so the skill matches the installed version.
