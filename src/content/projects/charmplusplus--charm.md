---
repo: "charmplusplus/charm"
name: "charm"
description: "The Charm++ parallel programming system. Visit https://charmplusplus.org/ for more information."
readmeQualityOk: true
url: "https://github.com/charmplusplus/charm"
language: "C++"
languages: ["C++", "C"]
languagePcts: [48, 28]
topics: ["hpc", "parallel-computing", "runtime", "asynchronous-tasks", "cpp"]
stars: 246
forks: 66
openIssues: 631
closedIssues: 2175
watchers: 17
contributors: 103
recentReleases: 0
createdAt: "2019-04-22T20:14:58Z"
lastCommitAt: "2026-12-29T04:35:27Z"
lastReleaseAt: "2021-10-25T19:14:32Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "legacy_hero", "community_hub"]
healthScore: 94
undervaluedScore: 39
maintainers: ["lvkale", "ritvikrao", "cabhinaba3"]
openGraphImageUrl: "https://opengraph.githubassets.com/83ac13d9ba13a5f9df59b7e4e634ddd671298d04d40af4e1e8b9dad096d4f7ac/charmplusplus/charm"
discussionCount: 41
---

# Charm++

## Introduction

Charm++ is a message-passing parallel language and runtime system.
It is implemented as a set of libraries for C++, is efficient,
and is portable to a wide variety of parallel machines.
Source code is provided, and non-commercial use is free.

Charm++ 9.0 runs on reconverse, the runtime layer in the
`contrib/reconverse` submodule; this line is the branch `recharm`. The
classic Converse runtime is on the branch `classic`, and 8.1.0 is its
last release.

## Getting the Latest Source

You can use anonymous Git access to obtain the latest Charm++ source
code, as follows:

     $ git clone --recurse-submodules https://github.com/charmplusplus/charm

Reconverse is the `contrib/reconverse` submodule, which is what
`--recurse-submodules` picks up. If you already cloned without it, run

     $ git submodule update --init -- contrib/reconverse

The build does this for you when the submodule is missing. To experiment with
a different reconverse, check the submodule out to the branch or commit
you want and rebuild:

     $ git -C contrib/reconverse fetch origin
     $ git -C contrib/reconverse checkout <branch-or-sha>
