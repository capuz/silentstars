---
repo: "ccp-volume-em/muvis-align"
name: "muvis-align"
description: "Image registration using multiview-stitcher"
readmeQualityOk: true
url: "https://github.com/ccp-volume-em/muvis-align"
homepage: "https://ccp-volume-em.github.io/muvis-align/"
language: "Python"
languages: ["Python"]
languagePcts: [94]
stars: 9
forks: 0
openIssues: 2
closedIssues: 21
watchers: 2
contributors: 3
recentReleases: 5
createdAt: "2024-09-05T07:38:06Z"
lastCommitAt: "2026-12-07T14:03:24Z"
lastReleaseAt: "2026-11-27T15:44:10Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 98
undervaluedScore: 82
maintainers: ["folterj", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/41ebdfc60b8931f93a7df970156b99f8257cbc9d926415076868a56623a59e3e/ccp-volume-em/muvis-align"
---

# muvis-align

Image registration pipeline for large volume EM and LM datasets, built on
[multiview-stitcher], with a [napari] plugin, a command-line pipeline and Jupyter notebooks.

## Documentation

Main documentation: [ccp-volume-em.github.io/muvis-align](https://ccp-volume-em.github.io/muvis-align/)

Generated documentation: [deepwiki.com/ccp-volume-em/muvis-align](https://deepwiki.com/ccp-volume-em/muvis-align)

## Quick start in your browser (Slurm cluster, no install)

The napari plugin can run in a container on a Slurm cluster (HPC), shown in your browser through [Xpra], without
installing Python or muvis-align yourself. This needs Apptainer on the cluster, ssh access to its login node
(preferably with an ssh key), and the `xpra-*.sh` scripts together in one folder on your own machine: download this
[repository as a ZIP](https://github.com/ccp-volume-em/muvis-align/archive/refs/heads/main.zip) and unzip it, or
clone it.

From your own machine, one command builds the container on the cluster if needed, starts the job, and opens napari
in your browser (on Windows in Git Bash, or as `.\xpra-connect.sh ...` from PowerShell):
