---
repo: "dcnieho/glassesTools"
name: "glassesTools"
description: "Tools for processing wearable eye tracker recordings"
readmeQualityOk: true
url: "https://github.com/dcnieho/glassesTools"
language: "Python"
languages: ["Python"]
languagePcts: [99]
stars: 10
forks: 2
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2024-05-24T18:25:20Z"
lastCommitAt: "2026-12-26T10:29:46Z"
lastReleaseAt: "2024-06-08T20:03:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 87
undervaluedScore: 66
maintainers: ["dcnieho", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/575de1f4320b14c19eb8f6de02b5afe37c6dc272ea872566254591af8bd320c4/dcnieho/glassesTools"
---

# GlassesTools v2.1.0
Tools for processing wearable eye tracker recordings. Used by [gazeMapper](https://github.com/dcnieho/gazeMapper) and [glassesValidator](https://github.com/dcnieho/glassesValidator).

If you use this package or any of the code in this repository, please cite:<br>
[Niehorster, D.C., Hessels, R.S., Benjamins, J.S., Nyström, M. and Hooge, I.T.C. (2023). GlassesValidator:
A data quality tool for eye tracking glasses. Behavior Research Methods. doi: 10.3758/s13428-023-02105-5](https://doi.org/10.3758/s13428-023-02105-5) ([BibTeX](#bibtex))

# How to acquire
GlassesTools is available from `https://github.com/dcnieho/glassesTools`, and supports Python 3.11 and later on Windows, MacOS and Linux.

The easiest way to acquire glassesTools is to install it directly into your Python distribution using the command
`python -m pip install glassesTools`. If you run into problems on MacOS to install the `imgui_bundle` package, you can
try to install it first with the command `SYSTEM_VERSION_COMPAT=0 pip install --only-binary=:all: imgui_bundle`.
