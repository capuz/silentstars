---
repo: "complytime/complyctl"
name: "complyctl"
description: "A command-line tool for streamlining end-to-end compliance workflows on local systems."
readmeQualityOk: true
url: "https://github.com/complytime/complyctl"
language: "Go"
languages: ["Go"]
languagePcts: [86]
stars: 38
forks: 24
openIssues: 27
closedIssues: 152
watchers: 5
contributors: 22
recentReleases: 0
createdAt: "2024-11-08T13:14:24Z"
lastCommitAt: "2026-12-10T15:55:29Z"
lastReleaseAt: "2025-01-13T17:38:32Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 96
undervaluedScore: 61
maintainers: ["marcusburghardt", "yvonnedevlinrh", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/0ad759a19cc4b18b3f174664274113303521e4a1a431d618e07de80d15c544a4/complytime/complyctl"
discussionCount: 0
---

# complyctl

A lightweight compliance runtime that pulls [Gemara](https://gemara.openssf.org/) policies from an OCI registry and executes scans via providers, producing compliance reports in multiple formats (EvaluationLog, OSCAL, SARIF, Markdown).

Providers are standalone executables that integrate complyctl with policy engines such as OpenSCAP, Ampel, and OPA. They are distributed separately (e.g., via the [complytime-providers](https://github.com/complytime/complytime-providers) package) and discovered automatically by naming convention (`complyctl-provider-*`). Run `complyctl providers` to list discovered providers on your system.
