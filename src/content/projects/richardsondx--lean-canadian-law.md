---
repo: "richardsondx/lean-canadian-law"
name: "lean-canadian-law"
description: "Canadian federal law in Lean 4: every Act and regulation as structural data, cross-references checked by the Lean kernel, in English and French."
readmeQualityOk: true
url: "https://github.com/richardsondx/lean-canadian-law"
homepage: "https://law.nshipyard.com"
language: "Lean"
languages: ["Lean", "Python"]
languagePcts: [79, 21]
stars: 290
forks: 47
openIssues: 183
closedIssues: 578
watchers: 3
contributors: 24
recentReleases: 0
createdAt: "2026-12-08T07:14:57Z"
lastCommitAt: "2026-12-18T21:52:15Z"
status: "newborn"
tags: []
healthScore: 92
undervaluedScore: 28
maintainers: ["richardsondx", "IntoTheDerk", "chorlacher"]
openGraphImageUrl: "https://opengraph.githubassets.com/cbec339789ad213fd440f00a7057b4e7c4e9fc4f37e66be896bdbc36a9a3c43a/richardsondx/lean-canadian-law"
---

# Lean Canadian Law

**Contribute or sponsor:** [law.nshipyard.com](https://law.nshipyard.com) is the public site for this project: the claim desk, the leaderboard, and the sponsor tiers.

Canadian federal law, written in Lean 4, so a proof checker can
check what the law says about itself and find where it fails.

Every consolidated federal Act and regulation, in English and in
French, turned into structural data: sections, subdivisions,
definitions, and cross-references. Then Lean checks the references.
Where a reference points nowhere, the failure is proved, and the
fault is listed in [results/](https://github.com/richardsondx/lean-canadian-law/blob/HEAD/results/).

This is the Canadian version of what Lexifina did for the United
States. Method credit: their writeup,
[Formally detecting logical errors in US law](https://lexifina.com/blog/logical-errors-in-us-law),
and their repo, [lexifina/lean-us-law](https://github.com/lexifina/lean-us-law).
This repo is independent work from the Canadian official sources.
