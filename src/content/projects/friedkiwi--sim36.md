---
repo: "friedkiwi/sim36"
name: "sim36"
description: "A System/36 simulator"
readmeQualityOk: true
url: "https://github.com/friedkiwi/sim36"
language: "C++"
languages: ["C++"]
languagePcts: [85]
stars: 9
forks: 3
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 4
recentReleases: 1
createdAt: "2026-09-11T17:54:36Z"
lastCommitAt: "2026-12-28T13:33:53Z"
lastReleaseAt: "2026-12-18T08:38:21Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 59
maintainers: ["friedkiwi"]
openGraphImageUrl: "https://opengraph.githubassets.com/69fa32ad5f872510a16e0147fe5cdaff9d6348c1f382a8b1bd97ac0ec591960b/friedkiwi/sim36"
---

# SIM/36

SIM/36 is a portable, MIT-licensed emulator of the IBM System/36,
written in C++17.

## Status

Experimental. SIM/36 can IPL user-supplied SSP 5.1 and SSP 7.5 volumes.
The repository distributes no IBM media or generated SSP volumes. A fresh
SSP 5.1 volume can be generated from the public distribution diskettes; see
`docs/installing-ssp-5.1.md`.

## Something is broken

I know. Pretty much everything is still broken. If you run into a particular
issue, use the `panic` command. This will ask you for what went wrong, and 
how to reproduce it, and will then create a ZIP file in your temp folder which
will contain the full internal state to help me debug it. Attach this ZIP file
to a Github issue, together with the SIM36 output until that point/
