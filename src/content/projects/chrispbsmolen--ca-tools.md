---
repo: "chrispbsmolen/ca-tools"
name: "ca-tools"
description: "The Covering Array Table: best known covering arrays CA(N; t, k, v) with checked arrays to download, and the tools that verify them"
readmeQualityOk: true
url: "https://github.com/chrispbsmolen/ca-tools"
homepage: "https://coveringarraytools.org/"
language: "Python"
languages: ["Python", "C"]
languagePcts: [49, 22]
topics: ["combinatorial-testing", "combinatorics", "covering-arrays", "open-problems", "combinatorial-design", "software-testing", "covering-array-tables"]
stars: 8
forks: 60
openIssues: 2
closedIssues: 13
watchers: 1
contributors: 59
recentReleases: 2
createdAt: "2026-08-03T16:14:09Z"
lastCommitAt: "2026-12-29T11:57:50Z"
lastReleaseAt: "2026-11-14T20:16:56Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 97
undervaluedScore: 74
maintainers: ["github-actions[bot]", "chrispbsmolen", "Ashish000011"]
openGraphImageUrl: "https://opengraph.githubassets.com/b569514079cd71d9e79a193767fb28eaf5d9d4b3cbc207308b1c3c574ace1976/chrispbsmolen/ca-tools"
discussionCount: 1
---

# Covering Array Tools

A maintained table of the best known covering arrays, at
https://coveringarraytools.org, with the arrays themselves wherever they
exist and the tools that check them. Built and maintained by Christopher
Smolen, independent researcher (ORCID 0009-0002-9537-7961).

The maintained version of this repository is at
https://github.com/chrispbsmolen/ca-tools. Forks and other copies may be out
of date.

A covering array CA(N; t, k, v) is a grid of N rows and k columns, each entry
one of v symbols, in which every choice of t columns contains every
combination of symbols at least once. Used as a test suite, it tries every
t-way combination of settings in N tests. The table records the smallest N
known for each strength t, number of columns k and number of symbols v.
