---
repo: "pjt222/putior"
name: "putior"
description: "Extract workflow diagrams from code annotations across 30+ languages"
readmeQualityOk: true
url: "https://github.com/pjt222/putior"
homepage: "https://pjt222.github.io/putior/"
language: "R"
languages: ["R"]
languagePcts: [98]
stars: 7
forks: 0
openIssues: 10
closedIssues: 81
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2024-04-24T08:45:21Z"
lastCommitAt: "2026-12-14T09:54:30Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 98
undervaluedScore: 78
maintainers: ["pjt222"]
openGraphImageUrl: "https://opengraph.githubassets.com/356201bebf094bd283d8b6bc5e3dc6188bc6e607c59168aa4acfe5e407445a4f/pjt222/putior"
fundingLinks: ["GITHUB:https://github.com/pjt222"]
---

# putior <img src="https://raw.githubusercontent.com/pjt222/putior/HEAD/man/figures/logo.png" align="right" height="139" alt="putior hex logo" />

> **Extract beautiful workflow diagrams from your code annotations**

**putior** (PUT + Input + Output + R) extracts structured annotations from source code and generates Mermaid flowchart diagrams. Document data pipelines, visualize workflows, and understand complex codebases -- across 30+ programming languages.

## TL;DR

```r
# 1. Add annotation to your script
# put label:"Load Data", output:"clean.csv"

# 2. Generate diagram
library(putior)
put_diagram(put("./"), show_artifacts = TRUE)
```
