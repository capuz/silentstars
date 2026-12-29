---
repo: "neitzert/SPITE"
name: "SPITE"
description: "Survey · Partition · Isolate · Test · Emit  A clean-room reverse engineering build pipeline for Coding Agents."
readmeQualityOk: true
url: "https://github.com/neitzert/SPITE"
homepage: "https://neitzert.io"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["engineering", "reverse"]
stars: 16
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 3
createdAt: "2026-11-15T20:49:05Z"
lastCommitAt: "2026-12-29T11:28:04Z"
lastReleaseAt: "2026-12-29T11:28:24Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 66
undervaluedScore: 24
maintainers: ["neitzert"]
openGraphImageUrl: "https://opengraph.githubassets.com/6022d81d39932cdff52414874c1bb9572a98fed1ed0aca2d3ed5f93eef739107/neitzert/SPITE"
---

# SPITE 0.3.0

**Survey · Partition · Isolate · Test · Emit**

A clean-room build pipeline for Codex, Claude Code and the terminal. It takes one software product from its public documentation to an independent open-source release, and keeps the paperwork that shows how.

The name comes from the five stages. Any other reading is your own.

## The idea

A clean-room build has two sides and a wall. One side studies a product and writes down what it does. The other side never sees the product or the notes, and builds from that written description alone. What comes out is new work that does the same job.

The hard part is the wall. SPITE runs every step through a runner that enforces it: each role works in its own session with only the tools and files that role is allowed, exactly one document crosses from one side to the other, and every step writes a record.
