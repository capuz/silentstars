---
repo: "rayone/machete"
name: "machete"
description: "macOS debloating and tuning toolkit for Apple Silicon"
readmeQualityOk: true
url: "https://github.com/rayone/machete"
language: "Shell"
languages: ["Shell"]
languagePcts: [82]
stars: 10
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-04-01T12:34:30Z"
lastCommitAt: "2026-12-17T10:23:00Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 55
undervaluedScore: 19
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/f43a8e17a07a75b2e18d80b9c2ece99ade409ea4a540f0cf3028c09ce9b60962/rayone/machete"
---

# Machete aka Mac-hete

Machete targets dedicated Apple Silicon inference hosts, not daily drivers.
The goal is to leave more unified memory and compute time for the model by
removing unnecessary background work. Start with [downloading and running Machete over SSH](#download-and-run-over-ssh), then [choose an inference profile](#dedicated-inference-host-over-ssh).

The launchd inventory
was inspected on macOS 27.2.1; OS-private services and SSV modifications require
fresh validation on every target build.

Includes SSV removal experiments, preference tuning, launchd service controls,
and a memory/CPU/GPU benchmark suite.

---
