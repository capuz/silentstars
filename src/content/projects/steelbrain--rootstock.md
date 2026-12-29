---
repo: "steelbrain/rootstock"
name: "rootstock"
description: "Rootstock is a general-purpose way to run arm64 and arm64e software on CPUs that can't run it by themselves."
readmeQualityOk: true
url: "https://github.com/steelbrain/rootstock"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
stars: 15
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 2
createdAt: "2026-12-29T09:20:07Z"
lastCommitAt: "2026-12-29T13:48:51Z"
lastReleaseAt: "2026-12-29T12:01:59Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 45
maintainers: ["steelbrain"]
openGraphImageUrl: "https://opengraph.githubassets.com/3de9d7bfb0cbb838a8494b76fe951156a7efda2b6840aee3467af1fa8cbdb24d/steelbrain/rootstock"
---

# Rootstock

Rootstock is a general-purpose way to run arm64 and arm64e software on CPUs that can't run it by themselves. It takes single
programs and whole operating systems, kernel included, and leaves them unchanged.

- **arm64 and arm64e on x86-64.** It translates ARM code to x86-64 code. A program runs in an ordinary process. A system runs
  in a KVM virtual machine, on the CPU's own page tables.
- **arm64e on plain arm64.** Many ARM CPUs lack what arm64e code uses, such as pointer authentication and the newer atomic
  instructions. The code runs on the CPU as it is, and only the instructions that the CPU can't do are replaced.

**Rootstock is in beta.** It changes daily, and any release may change any interface: [CHANGELOG.md](https://github.com/steelbrain/rootstock/blob/HEAD/CHANGELOG.md) says which.

## What it can run

For example:
