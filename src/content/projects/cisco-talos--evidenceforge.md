---
repo: "Cisco-Talos/EvidenceForge"
name: "EvidenceForge"
description: "Generate realistic synthetic security logs for cybersecurity threat hunting training and research"
readmeQualityOk: true
url: "https://github.com/Cisco-Talos/EvidenceForge"
language: "Python"
languages: ["Python"]
languagePcts: [95]
stars: 332
forks: 38
openIssues: 4
closedIssues: 9
watchers: 5
contributors: 5
recentReleases: 0
createdAt: "2026-03-11T18:00:22Z"
lastCommitAt: "2026-12-04T12:32:29Z"
lastReleaseAt: "2026-06-17T23:41:19Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 93
undervaluedScore: 29
maintainers: ["DavidJBianco", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/a0b4d0b7a356aaff310bcdbd2338241b305893a4a101cb1b2dad9f5b337d4a72/Cisco-Talos/EvidenceForge"
---

# EvidenceForge

Generate realistic synthetic security logs for cybersecurity threat hunting training and research.

For background on the project and why we built it, read our announcement:
[Introducing EvidenceForge: synthetic security logs that don't look (as) fake](https://blog.talosintelligence.com/introducing-evidenceforge-synthetic-security-logs-that-dont-look-as-fake).

See the [deterministic ground-truth contract](https://github.com/Cisco-Talos/EvidenceForge/blob/HEAD/docs/reference/ground-truth.md) for authored intent,
actual occurrences, source observation, and prevention semantics.
Evaluation checks process transitions by execution identity and reports source-specific
matching details, timing provenance and explicit diagnostic limits.

## What It Does

EvidenceForge creates multi-format security log datasets from YAML scenario definitions. You
describe an environment—users, systems, network topology, and normal activity—and an optional
attack storyline. EvidenceForge then generates temporally consistent evidence across all selected
formats, complete with cross-referenced identities, sessions, processes, timestamps, and network
connections.
