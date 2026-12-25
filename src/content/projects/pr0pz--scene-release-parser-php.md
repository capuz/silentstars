---
repo: "pr0pz/scene-release-parser-php"
name: "scene-release-parser-php"
description: "A library for parsing scene release names into simpler, reusable data."
readmeQualityOk: true
url: "https://github.com/pr0pz/scene-release-parser-php"
language: "PHP"
languages: ["PHP"]
languagePcts: [100]
topics: ["parser", "release", "scene", "scene-release", "warez", "warez-scripts", "warezscene", "parser-library", "predb"]
stars: 26
forks: 4
openIssues: 0
closedIssues: 15
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2022-11-23T13:58:51Z"
lastCommitAt: "2026-12-25T10:53:13Z"
lastReleaseAt: "2023-08-13T12:04:10Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 43
maintainers: ["pr0pz"]
openGraphImageUrl: "https://opengraph.githubassets.com/6965d8a6b619d8b6204dcd9b741e544e1e27189a62fe5f468b8f6523ce4c1acf/pr0pz/scene-release-parser-php"
---

# __Scene Release Parser__

## __A library for parsing scene release names into simpler, reusable data.__

_Like it? I'd appreciate the support :)_

### __Description__

This library parses scene release names and splits the data into smaller, simpler, human readable and therefore more reusable data.

The applied rules are mostly based on studying the [existing collection of Scene rules](https://scenerules.org/) and other release examples from a PreDB, since a lot of releases are not named correctly (specially older ones).

The approach was to implement an algorithm that can really parse a variety of scene releases from all decades. The main test file covers some more complex names.

### __Instructions__

I assume you already know some PHP and [composer](https://getcomposer.org/) is already installed on your computer. The next steps are:

› Install the library via composer ___OR___ download the [latest release](https://github.com/pr0pz/scene-release-parser-php/releases/latest);
```sh
$ composer require propz/release-parser
```
