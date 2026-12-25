---
repo: "nabsiddiqui/imagespace"
name: "imagespace"
description: "ImageSpace: A modern, GPU-accelerated image collection explorer. Static site generator for visualizing large image datasets with t-SNE layouts, HDBSCAN clustering, and interactive filtering."
readmeQualityOk: true
url: "https://github.com/nabsiddiqui/imagespace"
language: "JavaScript"
languages: ["JavaScript", "Python"]
languagePcts: [59, 39]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-02-09T03:02:18Z"
lastCommitAt: "2026-12-25T03:53:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 69
undervaluedScore: 34
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/7eb2f8252320201ecfd94ba126714b94819957742ff9e34e3a1f36616859a8fc/nabsiddiqui/imagespace"
---

ImageSpace turns a folder of images into a website you can explore. It places similar images near one another on a map, groups them into clusters, and lets you zoom, filter, and open any image to see the images most like it.

The website is an ordinary folder of files. It needs no database and no server-side code, so it can be put on any web host.

*Clustered and unclustered images together. The 27,471 images that fit no cluster (55%) are tinted indigo, and the counter at the bottom right gives both totals.*

*The same map with unclustered images hidden, which leaves the 22,114 clustered images (45%).*

*A close-up with one image opened to show its metadata and the ten images most like it. Clustered images keep their own colors, and unclustered images are indigo.*

## 1. Try the sample

The repository includes a finished example made from 500 WikiArt images. You do not need to install ImageSpace to view it. You need only a web browser and Python 3.

Download this repository, open a terminal in its folder, and run:

```bash
python3 -m http.server 5174 -d examples/sample-output
```

Then open http://localhost:5174 in your browser. Press Ctrl+C in the terminal when you are done.
