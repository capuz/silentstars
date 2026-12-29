---
repo: "huxuxuya/1C_bottleneck_becnchmark"
name: "1C_bottleneck_becnchmark"
description: "1C performance bottleneck diagnostics inside a VM: 90 verifiable probes from a click and BSL down to SQL, transactions and disk"
originalDescription: "Диагностика узких мест 1С внутри ВМ: 90 проверяемых проб от клика и BSL до SQL, транзакций и диска"
descriptionLang: "ru"
readmeQualityOk: true
url: "https://github.com/huxuxuya/1C_bottleneck_becnchmark"
homepage: "https://huxuxuya.github.io/1C_bottleneck_becnchmark/"
language: "1C Enterprise"
languages: ["1C Enterprise"]
languagePcts: [85]
topics: ["1c", "1c-enterprise", "benchmark", "bsl", "diagnostics", "edt", "performance", "postgresql", "yaxunit"]
stars: 6
forks: 0
openIssues: 9
closedIssues: 124
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-11-24T17:24:26Z"
lastCommitAt: "2026-12-29T17:08:38Z"
lastReleaseAt: "2026-12-25T07:14:43Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 64
maintainers: ["github-actions[bot]", "huxuxuya", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1470524092/bf8755bc-8ef6-45a9-8efd-9912be2368b3"
discussionCount: 0
---

> **Warning**
>
> **Project status: `alpha` (active development).** The interface, report structure, set of probes and data formats may change without backward compatibility.

## Summary: why this is needed

When users say **"1C is slow"**, people usually start guessing: is it the disk, the CPU, SQL, or the code. **1C Bottleneck Benchmark** runs a verifiable experiment directly inside the virtual machine and shows in plain language: **which link actually degraded, what stayed within normal range, and whom to pass the question to**.

| Question | Short answer |
|---|---|
| **Who it is for** | 1C and DBMS administrators, performance specialists, infrastructure teams |
| **What it checks** | The entire 1C work path: from a click and BSL code to SQL queries, transaction commits and disk |
| **What is needed to start** | One test 1C database — no hypervisor administrator rights and no agent installation on the host |
| **Latest build** | Current `.cf` in [GitHub Releases](https://github.com/huxuxuya/1C_bottleneck_becnchmark/releases/latest) · Native API `0.9.1` ([CMakeLists.txt](https://github.com/huxuxuya/1C_bottleneck_becnchmark/blob/HEAD/native/cpu-frequency/CMakeLists.txt)) |

---
