---
repo: "moyuan5989/sibon"
name: "sibon"
description: "Python you can prove"
readmeQualityOk: true
url: "https://github.com/moyuan5989/sibon"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 10
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-28T09:20:55Z"
lastCommitAt: "2026-12-29T22:49:56Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 42
maintainers: ["moyuan5989"]
openGraphImageUrl: "https://opengraph.githubassets.com/e036faeab681aa7baead3ea315c474de81d9ce5bda36923efe94e5784b824a45/moyuan5989/sibon"
---

# Sibon

**Python you can prove.** Write contracts, let Z3 do the proofs, run the same file on CPython.

Sibon checks functions written in a subset of Python. You say which inputs a function accepts and what must be true of
its result. `sibon check` then tries to prove that this holds for every allowed input, and if it doesn't, Sibon can
usually show you a call that fails.

The files are ordinary Python. There is no build step, and the rest of your code can import them.

[Installation](#installation) | [Reference](https://github.com/moyuan5989/sibon/blob/main/docs/reference.md) | [Examples](https://github.com/moyuan5989/sibon/blob/main/examples/README.md) |
[Limits](https://github.com/moyuan5989/sibon/blob/main/docs/limits.md) | [Soundness](https://github.com/moyuan5989/sibon/blob/main/docs/soundness.md) | [中文](https://github.com/moyuan5989/sibon/blob/main/README.zh.md)

## Example

How many rows of seats do you need for a group of people? This is `seats.py`:
