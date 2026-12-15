---
repo: "sketch-hq/fig2sketch"
name: "fig2sketch"
description: "fig2sketch is a command line tool that converts `.fig` files into Sketch design documents (`.sketch`), which can then be opened with Sketch applications."
readmeQualityOk: true
url: "https://github.com/sketch-hq/fig2sketch"
homepage: "https://www.sketch.com"
language: "Python"
languages: ["Python"]
languagePcts: [99]
stars: 173
forks: 13
openIssues: 0
closedIssues: 27
watchers: 16
contributors: 15
recentReleases: 0
createdAt: "2022-09-20T11:31:30Z"
lastCommitAt: "2026-12-15T10:03:51Z"
lastReleaseAt: "2023-02-17T08:55:00Z"
status: "thriving"
tags: []
healthScore: 90
undervaluedScore: 37
maintainers: ["jpedroso", "pseibel", "baxterma"]
openGraphImageUrl: "https://opengraph.githubassets.com/cb9e8148db1f744c253f7c0f88b3fc6c3cd5cb2b723e0e1e5a51a40784048cdc/sketch-hq/fig2sketch"
discussionCount: 1
---

# .fig to Sketch converter

fig2sketch is a command line tool that converts .fig files into Sketch design documents (.sketch), which can then be opened with [Sketch](https://www.sketch.com/) applications.

> **Important**
>
> Sketch `2025.1` introduced Frames as a replacement to Artboards. This was a breaking change in the Sketch file format, and has also been implemented as a breaking change in `fig2sketch`. If you are using Sketch `101` or older, you need to use fig2sketch `0.3.6`.

## How it works

fig2sketch reads design data from a .fig file and converts it into data that Sketch apps can open. While the conversion is as accurate as possible, the types of data supported by .fig files and .sketch documents are not exactly the same. This means that some data need to be prepared in slightly different ways so that they’re displayed with the highest fidelity possible in Sketch apps.

### Using the source code

1. Run `python src/fig2sketch.py <path to .fig file> <path to store the .sketch file>`
2. Open the resulting .sketch document in Sketch
