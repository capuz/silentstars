---
repo: "stefankuburovic/ng-checkup"
name: "ng-checkup"
description: "A one-minute modernization report for any Angular codebase: upgrade blockers, zoneless and signals readiness, testing, type safety, security, accessibility and translations. CLI, CI, VS Code and MCP."
readmeQualityOk: true
url: "https://github.com/stefankuburovic/ng-checkup"
homepage: "https://stefankuburovic.github.io/#ng-checkup"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["angular", "audit", "cli", "code-quality", "migration", "signals", "typescript", "zoneless", "accessibility", "angularjs"]
stars: 11
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-19T21:03:10Z"
lastCommitAt: "2026-12-31T11:26:57Z"
lastReleaseAt: "2026-12-31T09:22:26Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 53
maintainers: ["stefankuburovic"]
openGraphImageUrl: "https://opengraph.githubassets.com/ace43075824a4cfa915e2c82c80482b8732b56d051c28af6c05ae5cb2447727d/stefankuburovic/ng-checkup"
---

> **Renamed on npm:** since 1.6.1 the package is `ng-checkup-cli` (`npx ng-checkup-cli`). Versions up to 1.5.0 are still on npm as `ng-checkup`. The command it installs is still `ng-checkup`.

**A one-minute modernization report for any Angular codebase.**

Point it at a repository and it tells you how far the code is from current Angular, what will break on the next upgrade, and where the work is. Twelve areas get a grade, from the Angular version and third-party packages to security and bundle size, translation keys that resolve to nothing, accessibility defects and code that breaks server rendering are listed beside them (and a thirteenth graded area for AngularJS code still waiting to be migrated), every finding names the files, and the HTML report is one self-contained page you can hand to your team lead.

```bash
npx ng-checkup-cli
```

**[See a full example report →](https://stefankuburovic.github.io/ng-checkup/example.html)** (the Angular 12 version of the RealWorld example app)

---
