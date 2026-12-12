---
repo: "akumaburn/LiberShift"
name: "LiberShift"
description: "A novel fast LLM abliteration method"
readmeQualityOk: true
url: "https://github.com/akumaburn/LiberShift"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 16
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-19T14:37:01Z"
lastCommitAt: "2026-12-12T18:55:26Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 76
undervaluedScore: 13
maintainers: ["akumaburn"]
openGraphImageUrl: "https://opengraph.githubassets.com/cfb91b4a1b9aa8dfd2b3eb06ba4d45c330d61b8ecbbad05c393ee364c2d6657e/akumaburn/LiberShift"
---

# LiberShift

**Re-point the weights that write a refusal, instead of deleting them.**

Amir Farhad Eslampanah, 2026.

LiberShift is a weight edit for refusal removal. Standard abliteration deletes
the refusal component of each write atom. This keeps the component and rotates
it onto a measured acceptance direction, so the atom keeps its gate row, its up
row and its norm: the same features fire, and only the edge they write moves.

The removal half is prior art: Arditi et al.'s weight orthogonalization with
the norm-preservation idea from grimjim. The redirect, this repository's
novel contribution, is by Amir Farhad Eslampanah.
