---
repo: "pr0pz/scene-release-parser"
name: "scene-release-parser"
description: "A library for parsing scene release names into human readable data."
readmeQualityOk: true
url: "https://github.com/pr0pz/scene-release-parser"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["parser", "release", "scene", "warez", "warez-scripts", "warezscene", "scene-release", "parser-library", "predb"]
stars: 38
forks: 7
openIssues: 0
closedIssues: 6
watchers: 3
contributors: 2
recentReleases: 0
createdAt: "2022-11-22T14:27:38Z"
lastCommitAt: "2026-12-25T10:53:13Z"
lastReleaseAt: "2023-08-23T15:42:05Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 100
undervaluedScore: 41
maintainers: ["pr0pz"]
openGraphImageUrl: "https://opengraph.githubassets.com/eaa13eb951d69ebd63361092fbd302fe928a1a4ffb7d2528ab96aa2d2568bb2f/pr0pz/scene-release-parser"
---

# __Scene Release Parser__

## __A library for parsing scene release names into simpler, reusable data.__

_Like it? I'd appreciate the support :)_

### __Description__

This library parses scene release names and splits the data into smaller, simpler, human readable and therefore more reusable data.

The applied rules are mostly based on studying the [existing collection of Scene rules](https://scenerules.org/) and other release examples from a PreDB, since a lot of releases are not named correctly (specially older ones).

The approach was to implement an algorithm that can really parse a variety of scene releases from all decades. The tests in `tests/` cover complex examples across twelve release categories.

### __Instructions__

I suppose you already know some JavaScript and [Node](https://nodejs.org/en/) is already installed on your computer. The next steps are:

› Install the library via npm ___OR___ download the [latest release](https://github.com/pr0pz/scene-release-parser/releases/latest);

```sh
$ npm install release-parser
```

Import the default function and pass a release name and an optional section hint.
