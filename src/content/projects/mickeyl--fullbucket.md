---
repo: "mickeyl/FullBucket"
name: "FullBucket"
description: "Independent macOS downloader for Full Bucket Music plug-ins"
readmeQualityOk: true
url: "https://github.com/mickeyl/FullBucket"
language: "Swift"
languages: ["Swift"]
languagePcts: [88]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 6
createdAt: "2026-12-18T13:49:12Z"
lastCommitAt: "2026-12-24T12:32:46Z"
lastReleaseAt: "2026-12-23T10:59:19Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 45
maintainers: ["mickeyl", "jeremybernstein"]
openGraphImageUrl: "https://opengraph.githubassets.com/802f5e448bc502ac634959d66bac74205b522586a9ba126a82a7fe6d6fc38782/mickeyl/FullBucket"
---

# Full Bucket Downloader

I’m a big fan of [Björn Arlt’s plug-ins](https://www.fullbucket.de/music/vst.html). With so many fantastic instruments and effects to choose from, I ended up spending whole evenings comparing version numbers, downloading packages, and clicking through installers. I’d rather spend that time making music.

So I built a more convenient way to install and update Full Bucket Music plug-ins, at least on macOS. Full Bucket Downloader shows what’s installed, which updates are available, and exactly which version you’ll get. You can install a whole batch with one administrator prompt.

## Install Full Bucket Downloader

Requires macOS 14 or later on Apple silicon or Intel. Open the `.pkg` under **Assets** in the [latest release](https://github.com/mickeyl/FullBucket/releases/latest), or install from my Homebrew tap with

```sh
brew trust --cask mickeyl/formulae/fullbucket
brew install --cask mickeyl/formulae/fullbucket
```

## Update the downloader

**Coming from 0.9.0?** Run the [latest installer](https://github.com/mickeyl/FullBucket/releases/latest) once to enable self-updates.
