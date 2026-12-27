---
repo: "brunnojob/cifuse"
name: "cifuse"
description: "Turn noisy CI logs into grouped failures, exact evidence and investigation steps. Offline CLI, reusable GitHub Action and bilingual browser workbench. No API keys."
readmeQualityOk: true
url: "https://github.com/brunnojob/cifuse"
homepage: "https://brunnojob.github.io/cifuse/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [97]
topics: ["automation", "ci", "cli", "developer-tools", "devops", "github-actions", "github-pages", "javascript", "log-analysis", "offline"]
stars: 487
forks: 12
openIssues: 8
closedIssues: 23
watchers: 4
contributors: 14
recentReleases: 2
createdAt: "2026-11-07T19:24:34Z"
lastCommitAt: "2026-12-27T10:38:26Z"
lastReleaseAt: "2026-12-27T10:12:17Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "funded"]
healthScore: 83
undervaluedScore: 27
maintainers: ["brunnojob", "lowlevelbtw", "Kartikey22196"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1449671412/079dd35f-6645-4639-896b-896f30907e10"
fundingLinks: ["CUSTOM:https://donate.stripe.com/6oU8wQg9k9Hb8809CrfQI01"]
---

# CIFuse

**From failing CI to source evidence, contextual diagnostics and tested repair patches.**

[Try the workbench](https://brunnojob.github.io/cifuse/) · [Português](https://github.com/brunnojob/cifuse/blob/HEAD/README.pt-BR.md) · [Contribute](https://github.com/brunnojob/cifuse/blob/HEAD/CONTRIBUTING.md) · [Limitations](https://github.com/brunnojob/cifuse/blob/HEAD/docs/LIMITATIONS.md)

A failed build often means scrolling through the same errors, copying evidence into an issue, and checking whether the failure happened before. CIFuse automates that triage in your terminal, browser or GitHub job summary.

## Quick start

Run the bundled example with Node.js 22+ and Git:

```sh
npx --yes github:brunnojob/cifuse#v0.3.0 --demo
```

Requires Node.js 22+ and Git for the GitHub install. The initial install downloads source; local log analysis makes no network requests. Optional GitHub imports use the API. No npm registry release is required.
