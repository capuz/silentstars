---
repo: "zhongwangwei/CoLM-Desktop"
name: "CoLM-Desktop"
description: "CoLM202X cross-platform desktop workbench: site, regional and global simulation, multi-node parallel execution, parameter constraints and result evaluation"
originalDescription: "CoLM202X 跨平台桌面工作台：站点、区域与全球模拟，多节点并行，参数约束与结果评估"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/zhongwangwei/CoLM-Desktop"
homepage: "https://github.com/zhongwangwei/CoLM-Desktop/releases/latest"
language: "Rust"
languages: ["Rust"]
languagePcts: [79]
stars: 5
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-08-17T15:47:34Z"
lastCommitAt: "2026-12-30T10:07:23Z"
lastReleaseAt: "2026-11-20T12:58:33Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 88
undervaluedScore: 70
maintainers: ["zhongwangwei"]
openGraphImageUrl: "https://opengraph.githubassets.com/11f31b6bd75e7a5005d38011c7f5892caaae4d9b0fec77124c100c702e736336/zhongwangwei/CoLM-Desktop"
---

Cross-platform desktop workbench for CoLM202X site, regional and global spatial simulation<br>

CoLM Desktop integrates site and spatial case setup, parameter constraints, three-stage runs and result evaluation for CoLM202X into a single graphical interface. The three stages, surface data (`mksrfdata`), initial fields (`mkinidata`) and the main model loop (`colm`), are all carried out by the **Rust engine**, and the results are **bit-for-bit identical** to the original CoLM202X. The installer works out of the box, with no need to install Rust, Fortran, MPI or NetCDF build environments.

> **Warning**
>
> **The current version is the `0.3.0-beta.22` test release.** Features are still being iterated rapidly and may contain known or unknown defects. Keep backups of raw data and cases, and independently verify results before any formal scientific use.
