---
repo: "NanGarden31415926/PvZ2-Gardendless-GitHubLevels"
name: "PvZ2-Gardendless-GitHubLevels"
description: "Levels in this repository will be fetched by the Github Level Window in PvZ2: Gardendless!"
readmeQualityOk: true
url: "https://github.com/NanGarden31415926/PvZ2-Gardendless-GitHubLevels"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
stars: 39
forks: 20
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 7
recentReleases: 10
createdAt: "2026-10-11T08:56:20Z"
lastCommitAt: "2026-12-16T09:09:26Z"
lastReleaseAt: "2026-11-26T13:44:47Z"
status: "thriving"
tags: ["release_machine", "fork_magnet"]
healthScore: 78
undervaluedScore: 44
maintainers: ["github-actions[bot]", "SansGrinder", "Hoshi-ato"]
openGraphImageUrl: "https://opengraph.githubassets.com/0f36b1dc7e5362d932628424f0e23d8a5b65b57a6e91543cd37c3b106211f168/NanGarden31415926/PvZ2-Gardendless-GitHubLevels"
---

# PvZ2-Gardendless-GitHubLevels

[English](#english) | [中文](#中文)

---

## English

Levels in this repository are fetched by the **GitHub Level Window** in *PvZ2: Gardendless*.

### Repository Structure

**Level folders at the root must be named after their authors.** Repository maintenance files (`scripts/`, `tests/`, `.github/`, and `levels-index.json`) are separate from level submissions.

Each author must place their levels (files or subfolders) **inside a folder named after themselves**. Do **not** put level files directly in the root directory.
```
.
├── AuthorA/
│ ├── level1.json
│ └── level2.json
├── AuthorB/
│ ├── level1.json
│ └── SubFolder/
│ └── level3.json
└── ...
```
### Automatic level index

After a push to `main`, the **Generate levels index** GitHub Actions workflow generates and commits `levels-index.json` when its contents change. Maintainers can also run it manually from the Actions tab. Do not edit the generated index by hand.
