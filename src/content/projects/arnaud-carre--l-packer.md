---
repo: "arnaud-carre/L-Packer"
name: "L-Packer"
description: "Amiga & Atari Exe Packer"
readmeQualityOk: true
url: "https://github.com/arnaud-carre/L-Packer"
language: "C"
languages: ["C", "C++"]
languagePcts: [53, 45]
stars: 29
forks: 2
openIssues: 0
closedIssues: 3
watchers: 4
contributors: 1
recentReleases: 2
createdAt: "2025-11-03T22:23:12Z"
lastCommitAt: "2026-12-20T14:53:18Z"
lastReleaseAt: "2026-12-20T14:56:00Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 65
undervaluedScore: 37
maintainers: ["arnaud-carre"]
openGraphImageUrl: "https://opengraph.githubassets.com/a8c943ac76b93d67d5ba0aae178ef2db02d93bd798cac70473aa9440f756b00d/arnaud-carre/L-Packer"
---

# L-Packer 1.01

L-Packer is an executable compressor designed for 64K-style demos. Since I couldn’t choose between my two favorite platforms, L-Packer can pack both Atari and Amiga executables! Windows, MacOS and Ubuntu executable provided here in the github release section

## The Idea

If you’re targeting a 4K demo, nothing beats Shrinkler (Amiga) or STrinkler (Atari).

However, for 40K or 64K demos, Shrinkler’s decompression speed becomes a problem — it can take up to 30 seconds before your demo even starts. For that size range, Atari users often rely on UPX, while Amiga users use Cranker. Unfortunately, both offer relatively poor compression ratios.

So there was a gap to fill — something in between: a packer with good decompression speed without sacrificing too much compression efficiency.
That’s where the idea for L-Packer came from!
