---
repo: "PakhomovAlexander/afactory"
name: "afactory"
description: "Multi-agent coding factory made fast."
readmeQualityOk: true
url: "https://github.com/PakhomovAlexander/afactory"
homepage: "https://af.apkhmv.xyz"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [72, 28]
topics: ["agents", "factory", "harness", "review"]
stars: 85
forks: 9
openIssues: 311
closedIssues: 492
watchers: 0
contributors: 5
recentReleases: 3
createdAt: "2026-08-22T10:24:28Z"
lastCommitAt: "2026-12-02T09:01:18Z"
lastReleaseAt: "2026-09-15T18:16:10Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 91
undervaluedScore: 38
maintainers: ["PakhomovAlexander", "apakhomov"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1342698465/46a89c8c-bb07-4c5c-ac9a-7849b1d3cc8f"
---

`af` runs coding agents as pipelines over a Git repository. `af review` reviews a change;
`af task` makes one and verifies it. Every Worker, a Claude or Codex agent or a plain command,
works on a copy of your repository in its own sandbox and on its own token budget, and the
pipeline is a handful of files you commit in `.af/`. Committing, pushing and opening the pull
request stay your call ([Boundaries](#boundaries)).

The review pipeline `af onboard` drafts when the machine has both a Claude and a Codex login:

```text
                             +--> correctness  (Claude) --+
your change --> your checks -+                            +--> verdict and findings
                             +--> bugs         (Codex)  --+
```
