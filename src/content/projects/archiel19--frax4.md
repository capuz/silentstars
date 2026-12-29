---
repo: "Archiel19/FRAx4"
name: "FRAx4"
description: "Segmenting France Across Four Centuries - Official project repository"
readmeQualityOk: true
url: "https://github.com/Archiel19/FRAx4"
language: "QML"
languages: ["QML"]
languagePcts: [99]
stars: 7
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2025-05-23T22:37:31Z"
lastCommitAt: "2026-12-29T22:55:44Z"
status: "thriving"
tags: []
healthScore: 75
undervaluedScore: 41
maintainers: ["Archiel19", "marta-lopez-rauhut"]
openGraphImageUrl: "https://opengraph.githubassets.com/557a987105d536982079ea324f4e13b94b63e308489e3e4627c69cf347207040/Archiel19/FRAx4"
---

# Segmenting France Across Four Centuries
[Marta López-Rauhut](https://marta-lopez-rauhut.github.io/), Hongyu Zhou, [Loic Landrieu](https://loiclandrieu.com), [Mathieu Aubry](https://mathieuaubry.github.io)

Official implementation of [Segmenting France Across Four Centuries](https://arxiv.org/pdf/2505.24824) (ICDAR 2025).

Historical maps pre-date satellite imagery, offering insights into centuries of landscape transformation before the 1950s. Unlocking this information can, for example, support the development of sustainable long-term policies.

Visually comparing maps from different eras is a complex task. Segmenting the maps into Land Use and Land Cover (LULC) classes makes it easier, but segmenting maps manually is still extremely time-consuming. That is why several works have explored training models to segment historical maps automatically. However, the lack of annotated training data remains a major limitation.

We introduce <b>FRAx4</b>, a new dataset of historical maps tailored for analyzing long-term LULC evolution with limited annotations. Using our dataset, we train three segmentation baselines:
