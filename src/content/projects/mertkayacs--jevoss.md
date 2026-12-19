---
repo: "mertkayacs/jevoss"
name: "jevoss"
description: "Evaluation tools for Jev-compatible decision models, covering accuracy, calibration, hidden instructions, padding and consistency."
readmeQualityOk: true
url: "https://github.com/mertkayacs/jevoss"
homepage: "https://jevoss.mertkayacs.com"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["benchmark", "calibration", "decision-model", "jev", "llm-evaluation", "prompt-injection", "python", "red-teaming", "testing", "uncertainty-quantification"]
stars: 6
forks: 6
openIssues: 3
closedIssues: 5
watchers: 0
contributors: 7
recentReleases: 3
createdAt: "2026-10-01T04:27:17Z"
lastCommitAt: "2026-12-19T16:46:45Z"
lastReleaseAt: "2026-12-19T13:40:02Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "funded", "fork_magnet"]
healthScore: 89
undervaluedScore: 77
maintainers: ["mertkayacs", "imgbot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/11e05946edf3d4427ceeb425893f0ca993c4df84aa07495a6ad286730758be64/mertkayacs/jevoss"
fundingLinks: ["CUSTOM:https://eschatialabs.com/#sponsors"]
discussionCount: 0
---

Evaluation tools for decision models that speak the Jev API.<br>

JevOss is an open-source evaluation toolkit for decision models that speak TypeSafe's Jev API. Point it at any `/v1/systemone` server to score accuracy and calibration on 16 suites, run five probes that change a request in ways that should leave the answer alone, fit temperatures and conformal sets on your own labelled data, and compare two recorded runs with paired bootstrap intervals. The core uses only the Python standard library, and 12 ready recipes cover jobs from support routing to agent tool gating.

---

> Want to support us? For sponsorship inquiries: **[founders@eschatialabs.com](mailto:founders@eschatialabs.com?subject=Sponsorship%20inquiry%3A%20JevOss)**. We also accept GPU sponsorships.

## Why JevOss

An average score can hide a model that follows a planted instruction or answers a reworded question differently, so JevOss measures those cases one by one.
