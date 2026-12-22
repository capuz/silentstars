---
repo: "dkratzert/ShelXFile"
name: "ShelXFile"
description: "A parser and editor for SHELXL files."
readmeQualityOk: true
url: "https://github.com/dkratzert/ShelXFile"
language: "Python"
languages: ["Python"]
languagePcts: [97]
topics: ["shelxl", "parser", "editor", "atom", "molecule", "crystallography"]
stars: 15
forks: 1
openIssues: 1
closedIssues: 12
watchers: 4
contributors: 2
recentReleases: 0
createdAt: "2018-05-31T11:18:41Z"
lastCommitAt: "2026-12-22T20:13:22Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "legacy_hero"]
healthScore: 93
undervaluedScore: 59
maintainers: ["dkratzert", "dkratzert2"]
openGraphImageUrl: "https://opengraph.githubassets.com/daf0a2cd48672d03e8c79dd342b528436069318afea8c172597ba4396eda2d35/dkratzert/ShelXFile"
---

# Shelxfile

This is a full implementation of the SHELXL[[1](#references)] file syntax. Additionally it is able to edit SHELX properties using Python.
The implementation is Python3-only and supports SHELXL after 2017 (you should not use old versions anyway).
Shelxfile is used as file parser in StructureFinder[[3](#references)].

Shelxfile always keeps the file order intact. Every SHELX instruction like DFIX or an atom is stored as a class object in the list `Shelxfile._reslist`. When writing the Shelxfile content to disk, it writes the `_reslist` content to disk.

Shelxfile tries to detect all possible syntax errors that SHELXL would not like either. Use `verbose=True` during initialization for more output about syntax and other errors. Use `debug=True` to halt on errors. Otherwise, the parser is quiet except for really severe errors like a missing unit cell.

Not every part of Shelxfile is complete, for example it will not recognize if you add restraints with atom names that are not in the SHELX file. Please help me improving it!

**Source Code**

[You can find the ShelXfile source code at GitHub](https://github.com/dkratzert/ShelXFile).
