---
repo: "DeepFoldProtein/RESIDUDES"
name: "RESIDUDES"
description: "The DeepFold team's CASP17 stack: residudes (the campaign agent), residudes-engine (inputs and predictions from four models) and residudes-qa (scoring, clustering and selection) — with residudes-decoy, the 726,097-structure sampling pool, released."
readmeQualityOk: true
url: "https://github.com/DeepFoldProtein/RESIDUDES"
homepage: "https://residudes-decoy.deepfold.org"
language: "Python"
languages: ["Python"]
languagePcts: [95]
topics: ["alphafold3", "casp17", "model-selection", "protein-complexes", "protein-structure-prediction"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-11-23T04:53:54Z"
lastCommitAt: "2026-12-01T23:51:52Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 51
maintainers: ["delibae"]
openGraphImageUrl: "https://opengraph.githubassets.com/9b428b27ff41a351053818faa63fd878a0672400fa432b09fbc66fbd7ebed9da/DeepFoldProtein/RESIDUDES"
---

# RESIDUDES

Protein structure prediction software used by the DeepFold team in CASP17 (group 077). The repository contains
three components: an agent that carries a target from its sequence to a slate of five submitted models, halting at
the points where a human decision is required; a prediction toolkit; and a quality-assessment stack for ranking
the resulting models.

**How it did.** First of all groups in three CASP17 sections — non-immune protein complexes (1st of 86),
protein–nucleic acid complexes (1st of 62), accuracy estimation (EMA) on those complexes (1st of 14) — and second
of 42 in the pharmaceutical ligand section. The figure has every section entered, the four not led among them:
EMA on protein complexes (4th of 25), antibody–antigen complexes (18th of 93), monomers (14th of 98) and the
incidental ligands (27th of 59).
[The rankings in full, at the Prediction Center](https://predictioncenter.org/casp17/).
