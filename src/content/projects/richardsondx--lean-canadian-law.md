---
repo: "richardsondx/lean-canadian-law"
name: "lean-canadian-law"
description: "Canadian federal law in Lean 4: every Act and regulation as structural data, cross-references checked by the Lean kernel, in English and French."
readmeQualityOk: true
url: "https://github.com/richardsondx/lean-canadian-law"
homepage: "https://law.nshipyard.com"
language: "Lean"
languages: ["Lean"]
languagePcts: [82]
stars: 280
forks: 46
openIssues: 238
closedIssues: 254
watchers: 3
contributors: 21
recentReleases: 0
createdAt: "2026-12-08T07:14:57Z"
lastCommitAt: "2026-12-14T19:01:14Z"
status: "newborn"
tags: []
healthScore: 84
undervaluedScore: 26
maintainers: ["richardsondx", "IntoTheDerk", "muzammilrahimi"]
openGraphImageUrl: "https://opengraph.githubassets.com/e86b2b9861a3926d51e84a28092eecdb3b5e0790e1e411a65b1a4364e5dc4571/richardsondx/lean-canadian-law"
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
