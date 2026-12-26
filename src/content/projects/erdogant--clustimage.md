---
repo: "erdogant/clustimage"
name: "clustimage"
description: "clustimage is a python package for unsupervised clustering of images."
readmeQualityOk: true
url: "https://github.com/erdogant/clustimage"
homepage: "https://erdogant.github.io/clustimage"
language: "Jupyter Notebook"
languages: ["Jupyter Notebook"]
languagePcts: [100]
topics: ["clustering", "image-processing", "image-analysis", "python3"]
stars: 116
forks: 8
openIssues: 3
closedIssues: 26
watchers: 4
contributors: 2
recentReleases: 0
createdAt: "2021-11-02T11:45:31Z"
lastCommitAt: "2026-12-26T12:03:05Z"
lastReleaseAt: "2021-12-08T20:41:52Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "funded"]
healthScore: 98
undervaluedScore: 31
maintainers: ["erdogant", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/9ca3a2e17c918a39ac05c13bf07fad9b1ddc9151fb5920be4173c3ad57a1d7fa/erdogant/clustimage"
fundingLinks: ["GITHUB:https://github.com/erdogant", "BUY_ME_A_COFFEE:https://buymeacoffee.com/erdogant", "KO_FI:https://ko-fi.com/erdogant", "CUSTOM:https://erdogant.github.io/clustimage/pages/html/Documentation.html"]
---

**Cluster images, and bring them to life.**

clustimage is a Python library to detect natural groups or clusters of images. Multiple steps are pipelined where images are processed, features extracted, and the clusters evaluated across the feature space.
The optimal number of clusters is determined using methods such as *silhouette, dbindex, and derivatives* in combination with clustering methods, such as *agglomerative, kmeans, dbscan and hdbscan*.
clustimage allows you to determine the most robust clustering by efficiently searching across the parameters and by evaluating the clusters.
Besides clustering of images, the ``clustimage`` library can also find the most similar images for a new, unseen sample. The logic is similar to that of <a href="https://github.com/erdogant/clustaudio">clustaudio</a> and <a href="https://github.com/erdogant/clusttext">clusttext</a>. ⭐️Star it if you like it⭐️

---

---

``clustimage`` overcomes the following challenges: 

    * 1. Robustly groups similar images.
    * 2. Returns the unique images.
    * 3. Finds highly similar images for a given input image.
    * 4. Cluster on datetime or latlon coordinates when using photos.
