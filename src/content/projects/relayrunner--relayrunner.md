---
repo: "relayrunner/relayrunner"
name: "relayrunner"
description: "Unified CI routing for GitHub Action runners. Mix self-hosted and cloud providers, without code changes."
readmeQualityOk: true
url: "https://github.com/relayrunner/relayrunner"
homepage: "https://relayrunner.dev"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [75]
topics: ["ci", "continuous-deployment", "github-actions", "runners"]
stars: 95
forks: 11
openIssues: 48
closedIssues: 133
watchers: 1
contributors: 6
recentReleases: 10
createdAt: "2026-11-03T17:00:40Z"
lastCommitAt: "2026-12-16T01:04:18Z"
lastReleaseAt: "2026-11-14T20:33:57Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 94
undervaluedScore: 38
maintainers: ["zachdunn", "atticoos", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/3a5eb1efcedb33d48c1e39b17536b99b9ab54afe42bded91e3ebc7520f341c59/relayrunner/relayrunner"
---

**Route GitHub Actions jobs to the runners you already have.**

Each job goes to the first runner in your order that can take it right now: one of your own machines when it's online and free, an existing self-hosted runner, a hosted provider such as Blacksmith or Depot, or GitHub's hosted runners. You keep your usual push workflow and see the same checks and logs in GitHub.

It's for teams and individuals who want more control over their runners. Tune capacity, try a bigger runner or a different provider, and reorder your runners from the dashboard instead of editing workflows each time. Your runners become interchangeable: a job no longer depends on one service, so it starts sooner when one is busy, and each job can go to the runner that does it for less.

[PRODUCT.md](https://github.com/relayrunner/relayrunner/blob/HEAD/PRODUCT.md) describes the product in full: how routing works, the runner providers, and the principles behind them.
