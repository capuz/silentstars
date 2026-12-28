---
repo: "MHKhan50/smart-farming-advisory-agents"
name: "smart-farming-advisory-agents"
description: "Crop and irrigation advice for Pakistani farms from public weather and crop-yield data, with farmer review"
readmeQualityOk: true
url: "https://github.com/MHKhan50/smart-farming-advisory-agents"
language: "Jupyter Notebook"
languages: ["Jupyter Notebook", "Python"]
languagePcts: [61, 34]
topics: ["agentic-ai", "ai-agents", "jupyter-notebook", "llm"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-12-05T23:09:43Z"
lastCommitAt: "2026-12-28T14:30:37Z"
lastReleaseAt: "2026-12-12T15:26:28Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 30
maintainers: ["MHKhan50"]
openGraphImageUrl: "https://opengraph.githubassets.com/534455378c2096223fe0e14120cbbdd93862a15d4a256b9ca00df991328fdb91/MHKhan50/smart-farming-advisory-agents"
---

# Smart Farming Advisory: Leaf-Disease Advice That Knows When to Refer

**A farmer sends a photo of a leaf from the field. Should the system name the disease, or say "not sure, ask an
agronomist"? And how often is a confident answer still wrong?**

Version `0.1.0` · Python 3.9+ · numpy, scikit-learn, scikit-image · CPU baseline here, GPU model on Kaggle

Most plant-disease models are trained and tested on clean lab photos (PlantVillage) and report very high accuracy. Field
photos are harder: mixed backgrounds, several leaves, poor light. This project uses field photos and evaluates
**selective advice**: the system answers only when it is confident and refers the rest. It reports advice at three
levels (crop, healthy vs diseased, exact disease) and the costly error, **a diseased leaf called healthy**.

## Data
**PlantDoc** (Singh et al., 2020, CODS-COMAD; CC BY 4.0): 2,576 field photos, 13 crops, 28 classes (10 healthy, 18
diseased). Downloaded from the authors' GitHub repository into `data/`; not committed.
