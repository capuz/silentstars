---
repo: "foam-foundation/foam3"
name: "foam3"
description: "FOAM: Feature-Oriented Active Modeller, Version 3"
readmeQualityOk: true
url: "https://github.com/foam-foundation/foam3"
homepage: "https://foam-foundation.github.io/foam3/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [89]
stars: 50
forks: 36
openIssues: 91
closedIssues: 72
watchers: 5
contributors: 53
recentReleases: 0
createdAt: "2021-03-22T20:19:42Z"
lastCommitAt: "2026-11-30T15:05:18Z"
status: "thriving"
tags: ["needs_contributors", "legacy_hero", "fork_magnet"]
healthScore: 88
undervaluedScore: 57
maintainers: ["abdelaziz-mahdy", "jlhughes", "kgrgreer"]
openGraphImageUrl: "https://opengraph.githubassets.com/c400331fc58b5664706008b43a9bce115810295e85e4a1f2276ca7fdc6b37114/foam-foundation/foam3"
---

# FOAM3

**Start here → [foam-foundation.github.io/foam3](https://foam-foundation.github.io/foam3/)** — guides, tutorials, demos and videos.

Build fully featured high performance apps in less time using FOAM.

  * Application Speed
  * Application Size
  * Developer Efficiency

"Fast apps Fast"

FOAM3 is the active version of FOAM.

The FOAM1 [website](https://foam-framework.github.io/foam/) still contains many useful demos and videos (but some links may be broken).

Ask questions and get help on the [FOAM Discussion Group](https://groups.google.com/g/foam-framework-discuss). Or DeepWiki. 

## Remote deployment

To build and deploy to a remote linux instance

1. build: `./build.sh -ck[Jpom...]`
1. deploy: `./build.sh -TStandard,RemoteInstall,Java --user:foam user-id:3636 --remote-hostname:hostname`
1. visit: http://hostname:8080

## Style Guide

All code should follow the [style guide.](https://github.com/foam-foundation/foam3/blob/HEAD/doc/guides/StyleGuide.md)

## Testing
To run all, Java and Javacript, tests from the command-line, run:
`./build.sh -W9090 --run-tests`
