---
repo: "lasrod/assurance-forge"
name: "assurance-forge"
description: "Open-source tool for building and reviewing safety cases: GSN arguments stored as SACM 2.3, with AI review against the Safety Case Core Guidelines"
readmeQualityOk: true
url: "https://github.com/lasrod/assurance-forge"
homepage: "https://lasrod.github.io/assurance-forge/"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [62, 35]
topics: ["assurance-case", "cpp23", "functional-safety", "gsn", "imgui", "sacm", "safety-case", "safety-engineering"]
stars: 7
forks: 2
openIssues: 21
closedIssues: 167
watchers: 0
contributors: 3
recentReleases: 1
createdAt: "2026-04-18T00:13:15Z"
lastCommitAt: "2026-12-05T11:52:02Z"
lastReleaseAt: "2026-09-19T06:56:24Z"
status: "thriving"
tags: ["solo_builder", "community_hub"]
healthScore: 98
undervaluedScore: 68
maintainers: ["lasrod"]
openGraphImageUrl: "https://opengraph.githubassets.com/87c93a854f7ad48e8e06b25ff1f1645c51c6a37ab30a7f8ed2becff35b3f4fec/lasrod/assurance-forge"
discussionCount: 32
---

# Assurance Forge

Assurance Forge is an open-source tool for building, reviewing and navigating
safety cases. Engineers work in Goal Structuring Notation (GSN); the case is
stored as standard SACM 2.3 XMI, so it is never locked into the tool.

## Status

**Assurance Forge is being rebuilt in Rust, and `main` is where that happens.**
The rebuild opens a SACM 2.3 file and shows its argument as a GSN diagram, in
a desktop application and in the browser. Elements can be added and removed
and their text edited, with undo and redo, and the case saved back to SACM 2.3
XMI, with a recovery copy kept while changes are not saved.
