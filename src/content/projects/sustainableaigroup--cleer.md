---
repo: "sustainableaigroup/CLEER"
name: "CLEER"
description: "CLEER dashboard and data public repo."
readmeQualityOk: true
url: "https://github.com/sustainableaigroup/CLEER"
language: "HTML"
languages: ["HTML"]
languagePcts: [93]
stars: 20
forks: 4
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-09-09T13:48:29Z"
lastCommitAt: "2026-12-07T14:01:18Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 76
undervaluedScore: 33
maintainers: ["bgamazay", "Nidhal-Jegham", "sashavor"]
openGraphImageUrl: "https://opengraph.githubassets.com/561dbbb6f5d209ae2d6b1aaa5f524f1f54eaa75f06354e95af938ee32465e289/sustainableaigroup/CLEER"
---

# CLEER Dashboard

Public data and code for the [CLEER Dashboard](https://cleerdash.sustainableaigroup.com/) by
[Sustainable AI Group](https://sustainableaigroup.com/), which estimates the energy and carbon of
AI inference for closed and open models. Methodology: [CLEER Technical Report](https://reports.sustainableaigroup.com/CLEER-Tech-Report).

## Changelog
Data releases follow the CLEER version (e.g. CLEER-Text-0926) with quarterly updates; dashboard
features may be updated between data releases.

### Unreleased · Dashboard update
- **Energy by batch size** now shows the batch sizes each open model was measured at. From the
  1226 data some models add a batch-16 point, so sizes can differ between models.
- Hardware line shows input separately when it ran on a different GPU count or batch size.
- Data schema 1.2.0: adds `models[].batch_sizes` and `results.batch_curve_measured_wh`.
  Existing fields are unchanged; `batch_curve_wh` stays aligned to `batchSizes`, with null
  where a size was not measured.
