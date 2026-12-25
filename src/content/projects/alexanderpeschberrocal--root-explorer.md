---
repo: "AlexanderPeschBerrocal/root-explorer"
name: "root-explorer"
description: "Explore HEP ROOT files in your browser: browse TTrees and RNTuples, make plots, fit histograms and inspect individual events."
readmeQualityOk: true
url: "https://github.com/AlexanderPeschBerrocal/root-explorer"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["browser", "hep", "root", "ttree", "rntuple", "explorer", "streamlit"]
stars: 5
forks: 1
openIssues: 55
closedIssues: 85
watchers: 0
contributors: 4
recentReleases: 2
createdAt: "2026-08-07T11:58:12Z"
lastCommitAt: "2026-12-25T10:37:18Z"
lastReleaseAt: "2026-10-21T12:45:09Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 89
undervaluedScore: 58
maintainers: ["AlexanderPeschBerrocal", "JaLuka98", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/c409617e9e4353f5c2c80d9075b98812ae5bc27379e0579afeb49637e4045b49/AlexanderPeschBerrocal/root-explorer"
---

alt="ROOT Explorer icon" width="128">

# ROOT Explorer

**Explore HEP ROOT files directly in your browser.** ROOT Explorer is an interactive Streamlit app for browsing TTrees, RNTuples and stored ROOT objects, making plots, fitting histograms and inspecting individual events.

**[Documentation](https://root-explorer.readthedocs.io/en/stable/)** · **[Source](https://github.com/AlexanderPeschBerrocal/root-explorer)** · **[Issues](https://github.com/AlexanderPeschBerrocal/root-explorer/issues)**

## Features

- Browse TTrees, RNTuples, histograms, profiles and graphs.
- Plot branches and jagged particle collections with cuts, weights and derived variables.
- Make histograms, scatter plots and fits; inspect and rank individual events.
- Download figures and standalone Python scripts that reproduce them.

## Quick start

```bash
docker run --rm -p 127.0.0.1:8501:8501 ghcr.io/alexanderpeschberrocal/root-explorer:stable
```

Open <http://localhost:8501> and choose **Upload** to open a ROOT file, then follow [Your first plot](https://root-explorer.readthedocs.io/en/stable/getting-started.html).
