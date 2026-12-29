---
repo: "yuyi13/PySWEB"
name: "PySWEB"
description: "The Sydney Soil Water-Energy Balance Model"
readmeQualityOk: true
url: "https://github.com/yuyi13/PySWEB"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-02-16T23:26:47Z"
lastCommitAt: "2026-12-29T00:16:14Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 87
undervaluedScore: 63
maintainers: ["yuyi13"]
openGraphImageUrl: "https://opengraph.githubassets.com/9210be235742503a6460edac690b456c361686c15ebf3f1a2c5ec08c4f107397/yuyi13/PySWEB"
---

# PySWEB · Sydney Soil Water-Energy Balance model

The Sydney Soil Water-Energy Balance model (SWEB) estimates daily evapotranspiration (ET) and the soil moisture of the root zone together, on the 30 m grid of Landsat. It takes the ET that thermal satellite images indicate as the demand on a soil column of 1 m, supplies this demand as far as the water in the soil allows, and reports the part that stays unmet. PySWEB is the Python package of the model, and this repository is its home.

The package holds the 2 modules of the model, the readers of its inputs, and a command line. The repository adds 6 tutorials that run on synthetic data, and a pipeline that makes the product for any place from public archives, over an area or at the point of a station or a probe. [Yu et al. (2026)](https://doi.org/10.48550/arXiv.2608.19930) use SWEB for soil water nowcasting across paddocks. A full description of the model is in preparation; the scores that the records of changes of this repository quote are checks made during development.
