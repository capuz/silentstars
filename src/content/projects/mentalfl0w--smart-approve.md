---
repo: "mentalfl0w/smart-approve"
name: "smart-approve"
description: "High-risk-only approval hook with LLM risk analysis, behavior detection, protected-path interception, and decision memory for oh-my-pi (OMP) and pi-agent."
readmeQualityOk: true
url: "https://github.com/mentalfl0w/smart-approve"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["oh-my-pi", "omp-extension", "omp-plugin", "pi", "pi-extension", "pi-package"]
stars: 7
forks: 7
openIssues: 2
closedIssues: 1
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2026-07-23T08:13:13Z"
lastCommitAt: "2026-12-22T10:37:55Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 83
undervaluedScore: 57
maintainers: ["mentalfl0w", "geibos", "alexforster"]
openGraphImageUrl: "https://opengraph.githubassets.com/8934b9eba251795279069c187790d7430b045e5e97c7b5c1b64e949e210408b5/mentalfl0w/smart-approve"
---

# smart-approve

Smart Approve reviews risky tool calls in **oh-my-pi (OMP)** and **Pi**. By default, routine calls pass through without a prompt. Interactive mode asks you to decide unless a confirmed grant applies. Auto mode can use a model verdict for ordinary flagged operations. Critical operations require human approval.

## Quick start

This guide covers **Smart Approve 4.0.0**. To run this version from source, [build the checkout](https://github.com/mentalfl0w/smart-approve/blob/HEAD/CONTRIBUTING.md) and load `dist/index.js` in your host. For the latest published release, run `omp plugin install smart-approve` for OMP or `pi install npm:smart-approve` for Pi. Restart your host after installation.

**[New in 4.0](https://github.com/mentalfl0w/smart-approve/blob/HEAD/CHANGELOG.md)** — Model reviews assess risk and user authorization separately. If you maintain a custom reviewer, read [the migration notes](#migration-from-3x). Existing settings and saved grants keep their formats.
