---
repo: "YazhouZhu19/DSM"
name: "DSM"
description: "[IEEE TIP 2025] Cross-domain Few-shot Medical Image Segmentation via Dynamic Semantic Matching"
readmeQualityOk: true
url: "https://github.com/YazhouZhu19/DSM"
language: "Python"
languages: ["Python"]
languagePcts: [97]
stars: 21
forks: 4
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2024-09-06T06:13:57Z"
lastCommitAt: "2026-12-18T15:08:20Z"
status: "thriving"
tags: []
healthScore: 90
undervaluedScore: 32
maintainers: ["YazhouZhu19"]
openGraphImageUrl: "https://opengraph.githubassets.com/709e9a8e258c2aace535408b08662020c3f4e10464a111c13edd13120592f344/YazhouZhu19/DSM"
---

**How can a model trained on abdominal CT segment lungs on a chest radiograph?**

Given a few annotated images from the new domain, **Dynamic Semantic Matching
(DSM)** chooses which features to compare with each query image. The number
of channels it keeps can change from one support–query pair to the next.

## Results

The authors trained DSM on **AMOS-CT** with superpixel pseudo-labels and
evaluated it on four target domains. The table reports Dice similarity coefficients
(**DSC, % ↑**) from [Tables I and II](https://yazhouzhu19.github.io/data/papers/dsm-2025.pdf#page=8).
The two MRI rows use the reported three-structure averages.

| Target domain | 1-shot | 5-shot |
| :--- | ---: | ---: |
| **MS-CMR** · Cardiac MRI | 58.59 ± 4.76 | **59.63 ± 3.87** |
| **MI-PMR** · Pelvic MRI | 51.54 ± 2.39 | **53.82 ± 0.94** |
| **Chest-X-Ray** · Lungs | 78.64 ± 3.05 | **80.24 ± 5.51** |
| **ISIC2018** · Skin lesions | 51.95 ± 3.38 | **53.66 ± 2.27** |
