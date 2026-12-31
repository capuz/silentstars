---
repo: "ploppable-llama/SimCity4-Decomp"
name: "SimCity4-Decomp"
description: "A byte-identical decompilation of SimCity 4. Unaffiliated with Electronic Arts, trademarks and copyright remain with their owners. Go buy the game."
readmeQualityOk: true
url: "https://github.com/ploppable-llama/SimCity4-Decomp"
language: "C++"
languages: ["C++"]
languagePcts: [90]
stars: 16
forks: 5
openIssues: 8
closedIssues: 7
watchers: 1
contributors: 6
recentReleases: 1
createdAt: "2026-12-03T07:33:54Z"
lastCommitAt: "2026-12-31T11:26:22Z"
lastReleaseAt: "2026-12-03T07:38:31Z"
status: "thriving"
tags: []
healthScore: 89
undervaluedScore: 45
maintainers: ["noratheexplora", "ploppable-llama", "alfrothull"]
openGraphImageUrl: "https://opengraph.githubassets.com/52c7c3c452e8b21ff4b5771c5930a852d9a92d01933db183ea06f9ab6d696024/ploppable-llama/SimCity4-Decomp"
discussionCount: 1
---

# SimCity 4 decompilation

This project reconstructs the source code of SimCity 4 as it could have been written by its original developers. Compiled with the
original tools, that source must produce exactly the program that was sold, byte for byte. Matching bytes is only the first step: the
goal is idiomatic, well-structured C++ with meaningful names, which people can read, understand and build on.

## Progress

**1. Matching: does our source compile to the original bytes?**

6,142.8 KB of 6,449.9 KB of code. The target is all of it.

**2. Structural: is it built the way a C++ programmer would build it?**

An issue is a place that breaks one of our [structural rules](https://github.com/ploppable-llama/SimCity4-Decomp/blob/HEAD/docs/structural-rules.md), counted by scripts. Newly matched functions bring issues with them; clean-up removes them.

**3. Semantic: do the names say what things mean?**

How sure we are that a function has its original name, judged by evidence such as the Mac versions of the game. Weighted by how often each kind of evidence is right, about 26% of the function names are backed so far. For types, members and variables there is no such evidence yet.
