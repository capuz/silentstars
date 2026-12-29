---
repo: "steelbrain/rootstock"
name: "rootstock"
description: "Rootstock is a general-purpose way to run arm64 and arm64e software on CPUs that can't run it by themselves."
readmeQualityOk: true
url: "https://github.com/steelbrain/rootstock"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
stars: 22
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 2
createdAt: "2026-12-29T09:20:07Z"
lastCommitAt: "2026-12-29T15:44:43Z"
lastReleaseAt: "2026-12-29T12:01:59Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 41
maintainers: ["steelbrain"]
openGraphImageUrl: "https://opengraph.githubassets.com/b02166652d24fcbe1c112b9de0f698561e0e6c3afa28e212aeee304c59ce54f1/steelbrain/rootstock"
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
