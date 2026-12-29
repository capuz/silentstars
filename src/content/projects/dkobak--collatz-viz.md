---
repo: "dkobak/collatz-viz"
name: "collatz-viz"
description: "Visualizing the Collatz conjecture"
readmeQualityOk: true
url: "https://github.com/dkobak/collatz-viz"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 23
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2025-03-16T20:55:12Z"
lastCommitAt: "2026-12-29T15:46:32Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 29
maintainers: ["dkobak"]
openGraphImageUrl: "https://opengraph.githubassets.com/82f234c76b793b3a898048f4cfba906e895ed3554dbec3a7e35e2f04ceb91ed4/dkobak/collatz-viz"
---

# Visualizing the Collatz conjecture

The [Collatz conjecture](https://en.wikipedia.org/wiki/Collatz_conjecture) says that every positive integer eventually reaches 1 if one keeps halving it when it is even, and tripling it and adding 1 when it is odd. The figure shows the resulting paths for all starting numbers below 1 million.

## Usage

With `uv` installed, run

```
uv run collatz.py
```

This takes under a minute and produces two files: `collatz-1mln.pdf` (A4 landscape, paths rasterized to 600dpi) and `collatz-1mln-16x9.png` (16:9, 2400px wide). The first run downloads the [Source Serif 4](https://fonts.google.com/specimen/Source+Serif+4) font.

## Credits

Inspired by https://mathematica.stackexchange.com/a/85731 (Patrick Scheibe, 2015) which was in turn inspired by https://www.reddit.com/r/math/comments/38cg9r/a_beautiful_picture_related_to_collatz_conjecture/ (code at https://github.com/abogatskiy/collatz;  Alexander Bogatskiy, 2015).

## Change history

* The initial version was written by me in March 2025 and only showed paths from 5000 random starting numbers:
