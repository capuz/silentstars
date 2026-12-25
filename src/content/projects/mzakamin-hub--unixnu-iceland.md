---
repo: "mzakamin-hub/UniXNU-iceland"
name: "UniXNU-iceland"
description: "macOS 27.3 on the OnePlus Pad 4 (SM8850, iceland): UniXNU-style device repository"
readmeQualityOk: true
url: "https://github.com/mzakamin-hub/UniXNU-iceland"
language: "C"
languages: ["C", "C++"]
languagePcts: [55, 20]
topics: ["hakios", "macos", "oneplus", "unixnu"]
stars: 12
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-30T10:57:10Z"
lastCommitAt: "2026-12-25T10:53:25Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 34
maintainers: ["mzakamin-hub"]
openGraphImageUrl: "https://opengraph.githubassets.com/0b0b17536b69309680bfe024c8f3f6ee405099d421dab01cc489c8560e01106b/mzakamin-hub/UniXNU-iceland"
---

# UniXNU iceland

macOS 27.3 (26C5035r) on the OnePlus Pad 4, codename `iceland`, with the Qualcomm SM8850 ("kaanapali",
Snapdragon 8 Elite Gen 5). The repository follows the layout of the UniXNU device repositories
([UniXNU-sheng](https://github.com/UniXNU/UniXNU-sheng)): a board description, a porting record, the board's drivers,
an ordered xnu patch series, tools, scripts and documentation.

The port runs from the tablet's own storage beside Linux (dual boot). It boots Apple's unmodified macOS 27.3 user
space with an xnu kernel built from Apple's open source release plus the changes in this repository.
