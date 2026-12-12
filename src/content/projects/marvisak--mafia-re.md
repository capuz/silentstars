---
repo: "Marvisak/mafia-re"
name: "mafia-re"
description: "Decompilation of Mafia: The City of Lost Heaven"
readmeQualityOk: true
url: "https://github.com/Marvisak/mafia-re"
language: "C++"
languages: ["C++"]
languagePcts: [94]
stars: 85
forks: 7
openIssues: 0
closedIssues: 1
watchers: 5
contributors: 5
recentReleases: 0
createdAt: "2025-02-25T18:19:07Z"
lastCommitAt: "2026-12-12T18:59:04Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 100
undervaluedScore: 48
maintainers: ["Marvisak", "mkobier"]
openGraphImageUrl: "https://opengraph.githubassets.com/703a9935f6fcdacc319b1048fd259d53184af680e4d00da636b238c6b3e50439/Marvisak/mafia-re"
---

# Mafia-RE

A byte-exact decompilation of *Mafia: The City of Lost Heaven* (Illusion Softworks, 2002) for PC. When this source is
built with the compilers and linkers the game was made with, it produces files identical to the original binaries.

The main target is version 1.2, the last official patch and the version Steam ships. Version 1.0, patch 1.1 and Steam's
2010 rebuild of the setup are built from the same source, with their differences behind macros.

## Progress

Each card counts the binary's own functions and leaves out the C runtime. *Implemented* is how many of them have source.
*Accuracy* is [reccmp](https://github.com/isledecomp/reccmp)'s average score for those functions, and the bar adds up the
scores of all of them. [`docs/progress/`](https://github.com/Marvisak/mafia-re/blob/HEAD/docs/progress) lists the score of every function.
