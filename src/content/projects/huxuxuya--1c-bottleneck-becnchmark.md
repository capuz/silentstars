---
repo: "huxuxuya/1C_bottleneck_becnchmark"
name: "1C_bottleneck_becnchmark"
description: "1C bottleneck diagnostics inside a VM: 90 verifiable probes from click and BSL down to SQL, transactions, and disk"
originalDescription: "Диагностика узких мест 1С внутри ВМ: 90 проверяемых проб от клика и BSL до SQL, транзакций и диска"
descriptionLang: "ru"
readmeQualityOk: true
url: "https://github.com/huxuxuya/1C_bottleneck_becnchmark"
language: "1C Enterprise"
languages: ["1C Enterprise"]
languagePcts: [83]
topics: ["1c", "1c-enterprise", "benchmark", "bsl", "diagnostics", "edt", "performance", "postgresql"]
stars: 6
forks: 0
openIssues: 13
closedIssues: 110
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-11-24T17:24:26Z"
lastCommitAt: "2026-12-28T12:16:12Z"
lastReleaseAt: "2026-12-25T07:14:43Z"
status: "newborn"
tags: ["hidden_gem", "release_machine", "under_pressure"]
healthScore: 98
undervaluedScore: 59
maintainers: ["github-actions[bot]", "huxuxuya"]
openGraphImageUrl: "https://opengraph.githubassets.com/bc1b477789fffe462542f43dfddff6d44190cf9763bb3714186153f5bee987cb/huxuxuya/1C_bottleneck_becnchmark"
---

> **Warning**
>
> **Project status: `alpha` (active development).** The interface, report structure, set of probes, and data formats may change without backward compatibility.

## In brief: why this is needed

When users say **"1C is slow"**, people usually start guessing: is it the disk, the CPU, SQL, or the code? **1C Bottleneck Benchmark** runs a verifiable experiment directly inside the virtual machine and shows, in plain language, **which link actually degraded, which stayed within normal range, and who to pass the question to**.
