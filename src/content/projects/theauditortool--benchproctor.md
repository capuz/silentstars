---
repo: "TheAuditorTool/BenchProctor"
name: "BenchProctor"
description: "Open SAST benchmark corpus.Score SARIF 2.1.0 output with TPR, FPR, and Youden's J."
readmeQualityOk: true
url: "https://github.com/TheAuditorTool/BenchProctor"
homepage: "https://benchproctor.com"
language: "Python"
languages: ["Python"]
languagePcts: [30]
topics: ["appsec", "benchmark", "owasp", "owasp-top-10", "sarif", "sast", "security", "security-testing", "static-analysis", "vulnerability-detection"]
stars: 20
forks: 4
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-03-19T15:08:35Z"
lastCommitAt: "2026-11-29T12:22:20Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 88
undervaluedScore: 32
maintainers: ["TheAuditorTool"]
openGraphImageUrl: "https://opengraph.githubassets.com/28674eb01a4f213fc1d3bc6e188c786a59b19d17a4c5d9475cf49cac6d1025a6/TheAuditorTool/BenchProctor"
fundingLinks: ["GITHUB:https://github.com/TheAuditorTool"]
---

# BenchProctor

**Ground truth for SAST.** An open benchmark with machine-readable ground truth and deterministic
SARIF scorers, for measuring how accurately a static analysis tool identifies true vulnerabilities
in benchmark code and how often it flags safe code.

**[benchproctor.com](https://benchproctor.com)** · [blog](https://blog.benchproctor.com) · Apache-2.0

> ## Release status
>
> **The current release is 2026.11.22.1:** the cases and answer keys of 2026.11.22 with both
> scorers fixed (see [changelog.md](https://github.com/TheAuditorTool/BenchProctor/blob/HEAD/changelog.md)). It is a curated release:
>
> - **15,372 standalone cases** in 11 languages across 21 framework targets, exactly 7,686
>   vulnerable and 7,686 safe;
> - **368 multi-service applications** in five languages, holding 5,284 labeled flows.
>
> New in 2026.11.22: every framework is drawn in its **API generations**, an older line that is
> still widely deployed beside the current one, and the long-term-support line where the project
> has one (Spring Boot 2.7, 3.5 and 4.1, for example), each in its own folder.
