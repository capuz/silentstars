---
repo: "lasrod/assurance-forge"
name: "assurance-forge"
description: "Open-source tool for building and reviewing safety cases: GSN arguments stored as SACM 2.3, with AI review against the Safety Case Core Guidelines"
readmeQualityOk: true
url: "https://github.com/lasrod/assurance-forge"
homepage: "https://lasrod.github.io/assurance-forge/"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [58, 35]
topics: ["assurance-case", "cpp23", "functional-safety", "gsn", "imgui", "sacm", "safety-case", "safety-engineering"]
stars: 7
forks: 2
openIssues: 54
closedIssues: 444
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-04-18T00:13:15Z"
lastCommitAt: "2026-12-19T09:35:46Z"
lastReleaseAt: "2026-09-19T06:56:24Z"
status: "thriving"
tags: ["solo_builder", "community_hub"]
healthScore: 98
undervaluedScore: 67
maintainers: ["lasrod"]
openGraphImageUrl: "https://opengraph.githubassets.com/d069eb66f261cfb7c9dec34731a6d17410bc85759c2a67e224860ac0fa8a01b9/lasrod/assurance-forge"
discussionCount: 32
---

# Assurance Forge

Assurance Forge is an open-source tool for building, reviewing and navigating
safety cases. Engineers work in Goal Structuring Notation (GSN); the case is
stored as standard SACM 2.3 XMI, so it is never locked into the tool.

## Status

**Assurance Forge is being rebuilt in Rust, and `main` is where that happens.**
Its latest release is 0.4.0-alpha.2. It opens a SACM 2.3 file and shows its
argument as a GSN diagram, in a desktop application and in the browser. Elements can be added and removed
and their text edited, with undo and redo, and the case saved back to SACM 2.3
XMI, with a recovery copy kept while changes are not saved.
