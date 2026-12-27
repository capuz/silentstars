---
repo: "linuxmint/cinnamon-spices-extensions"
name: "cinnamon-spices-extensions"
description: "Extensions for the Cinnamon desktop"
readmeQualityOk: true
url: "https://github.com/linuxmint/cinnamon-spices-extensions"
homepage: "http://cinnamon-spices.linuxmint.com"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [79]
stars: 167
forks: 209
openIssues: 104
closedIssues: 127
watchers: 14
contributors: 97
recentReleases: 0
createdAt: "2017-01-19T13:53:39Z"
lastCommitAt: "2026-12-27T15:36:54Z"
status: "thriving"
tags: ["legacy_hero", "fork_magnet"]
healthScore: 86
undervaluedScore: 49
maintainers: ["Alan01", "haggen88", "klangman"]
openGraphImageUrl: "https://opengraph.githubassets.com/e32a3c345179d39a82b9bd94001a73c56004bfd714060e6ac7738d52bb2e1476/linuxmint/cinnamon-spices-extensions"
---

# cinnamon-spices-extensions

This repository hosts all the extensions available for the Cinnamon desktop environment.

Users can install spices from https://cinnamon-spices.linuxmint.com, or directly from within Cinnamon -> System Settings.

# Definitions

## UUID

Each spice is given a name which uniquely identifies them.

That name is their UUID and it is unique.

## Author

Each spice has an author.

The github username of the author is specified in the spice's info.json file.

# File structure

A spice can contain many files, but it should have the following file structure:

- UUID/
- UUID/info.json
- UUID/screenshot.png
- UUID/README.md
- UUID/files/
- UUID/files/UUID
- UUID/files/UUID/metadata.json
- UUID/files/UUID/extension.js
- UUID/files/UUID/icon.png

There are two important directories:

- UUID/ is the root level directory, it includes files which are used by the website and on github.
- UUID/files/ represents the content of the ZIP archive which users can download from https://cinnamon-spices.linuxmint.com or which is sent to Cinnamon when installing the spice from System Settings. This is the content which is interpreted by Cinnamon itself.
