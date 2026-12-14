---
repo: "anton-abyzov/specwithcode"
name: "specwithcode"
description: "One SI for all your work. SI = super intelligence: the models you already use, working as one. Persi runs Claude Code, Codex and Copilot as one team on your own machines, with a coordinator per project and review by another model family. Open source, MIT."
readmeQualityOk: true
url: "https://github.com/anton-abyzov/specwithcode"
homepage: "https://persi.dev"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [93]
topics: ["ai-coding-agents", "claude-code", "codex", "coding-agents", "github-copilot", "macos", "agentic-coding", "ai-agents", "cursor", "developer-tools"]
stars: 30
forks: 9
openIssues: 7
closedIssues: 10
watchers: 0
contributors: 5
recentReleases: 10
createdAt: "2026-10-26T15:58:05Z"
lastCommitAt: "2026-12-14T19:36:14Z"
lastReleaseAt: "2026-10-27T06:27:24Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 91
undervaluedScore: 49
maintainers: ["anton-abyzov"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1434606433/7dd4d107-1f0e-4697-b591-7c0d2eee41fa"
discussionCount: 2
---

```sh
curl -fsSL https://specwithcode.com/install.sh | bash
```

## What it does

The pictures on this page are headless captures of the released 1.1.28 app running a demonstration project, cropped and scaled and not otherwise edited. The command line has no picture yet; a recording waits for the release that has these commands.

### More artifacts from the same run

### Charts in replies and reports

Persi asks agents to lead small numeric comparisons with charts. A Markdown `chart` fence works in replies and saved reports, even offline. Use `stack` for parts of a whole. Count a shared pool once. The bar shows each part’s share of the sum.

```chart
stack | Storage | GB
Used | 80
Free | 20
```

Use `bars` in the first line for independent values. These bars start at zero and extend to the largest value, or to 100 for rates in `%`. Give 2–8 labels, one unit and nonnegative numbers with up to nine whole digits and three decimal places. A percentage stack must total 100. Incomplete or invalid data stays readable as code.
