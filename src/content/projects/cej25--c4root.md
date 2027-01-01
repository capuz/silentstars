---
repo: "cej25/c4Root"
name: "c4Root"
description: "FairRoot-based analysis software for decay spectroscopy experiments"
readmeQualityOk: true
url: "https://github.com/cej25/c4Root"
language: "C"
languages: ["C", "C++"]
languagePcts: [68, 30]
stars: 5
forks: 4
openIssues: 5
closedIssues: 43
watchers: 5
contributors: 13
recentReleases: 0
createdAt: "2023-09-05T13:57:33Z"
lastCommitAt: "2027-01-01T11:40:33Z"
lastReleaseAt: "2025-05-27T15:26:26Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 84
maintainers: ["cej25"]
openGraphImageUrl: "https://opengraph.githubassets.com/e12c984a1c137a6aa65f78c08ac8d0438583ce05b3cf19343175a0b06e550369/cej25/c4Root"
discussionCount: 1
---

# c4Root

c4Root is a FairRoot-based software inspired by [R3BRoot](https://github.com/R3BRootGroup/R3BRoot) for the experimental analysis of HISPEC/DESPEC nuclear physics experiments.

Contact: calum.e.jones@gmail.com

## Development

- Calum Eoin Jones
- Johan Emil Linnestad Larsson
- Jeroen Peter Bormans
- Nicolas James Hubbard
- Elisa Maria Gandolfo
- Kathrin Wimmer

- OpenAI model Astra 6.1 and Anthropic model Opus 5.5 have been used as part of a code review to audit memory leaks and performance issues in addition to the design of improved analysis flow features.

Documentation on the usage of this software is currently in progress. Basic instructions are otherwise provided below.

## Requirements

- [ucesb](https://git.chalmers.se/expsubphys/ucesb.git)
- [FairRoot](https://github.com/FairRootGroup/FairRoot), version 18.2.1 or later
- ROOT compatible with the selected FairRoot installation
- FairLogger
- VMC
- CMake 3.11 or later

### FairSoft

FairSoft is **not a direct requirement of c4Root**, and c4Root does not require the `SIMPATH` environment variable.
