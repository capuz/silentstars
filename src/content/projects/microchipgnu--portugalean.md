---
repo: "microchipgnu/portugalean"
name: "portugalean"
description: "Portuguese law in Lean 4: the Constitution and eight codes as structural data, cross-references checked by the Lean kernel"
readmeQualityOk: true
url: "https://github.com/microchipgnu/portugalean"
homepage: "https://microchipgnu.github.io/portugalean/"
language: "Lean"
languages: ["Lean", "Python"]
languagePcts: [67, 25]
stars: 77
forks: 20
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 11
recentReleases: 1
createdAt: "2026-12-10T17:38:36Z"
lastCommitAt: "2026-12-16T02:13:54Z"
lastReleaseAt: "2026-12-11T15:03:14Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 35
maintainers: ["microchipgnu", "0xNuno", "Jhacarreiro"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1491639443/74d40d93-0fb6-4b4b-8eb4-caa681d27257"
---

# portugalean

`████████░░░░░░░░░░░░░░░░░░░░░░` **28% read.** 736 of the 2,627 [candidate defects](https://microchipgnu.github.io/portugalean/quadro.html) have been read against the acts as published: 736 by AI agents, 0 by people. [Read one](https://github.com/microchipgnu/portugalean/blob/HEAD/CONTRIBUTING.md).

Static analysis of the cross-references in Portuguese legislation, with the structural
facts checked by the Lean 4 kernel.

The pipeline takes the consolidated text of nine Portuguese codes from the Diário da
República Eletrónico, gives every article, número and alínea a stable identifier, finds the
references between them, and reports the ones that point at a provision that does not exist
or is repealed. Each such finding is proved against the dataset in Lean and compared with
the acts as published.
