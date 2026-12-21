---
repo: "chem-william/molio"
name: "molio"
description: "Rust library for reading chemical formats"
readmeQualityOk: true
url: "https://github.com/chem-william/molio"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["cheminformatics", "chemistry"]
stars: 7
forks: 1
openIssues: 2
closedIssues: 5
watchers: 1
contributors: 2
recentReleases: 1
createdAt: "2025-04-18T12:38:49Z"
lastCommitAt: "2026-12-21T19:48:16Z"
lastReleaseAt: "2026-12-13T12:08:55Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 86
undervaluedScore: 76
maintainers: ["chem-william", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/e003c09a3649704b15c26413eeb4618aa0b562da1248172e9bfa6512ad511c4f/chem-william/molio"
---

# molio

`molio` is a Rust library for reading and writing chemistry files used in computational chemistry simulations. It provides a unified interface to access atomic (positions, velocities, atomic symbols) and trajectory (frames, topology) information and other data across various chemical file formats.

Currently supports

| Format              | Extension |
| ------              | --------- |
| (Extended) XYZ      | .xyz      |
| PDB                 | .pdb      |
| SDF                 | .sdf      |
| SMILES              | .smi      |
| AMBER Trajectories  | .nc       |
| AMBER Traj          | .ncrst    |
| TNG (read-only)     | .tng      |

This project is heavily inspired by [`chemfiles`](https://github.com/chemfiles/chemfiles/), a modern C++ library with the same purpose.
