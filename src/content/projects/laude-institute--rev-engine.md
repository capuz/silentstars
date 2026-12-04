---
repo: "laude-institute/rev-engine"
name: "rev-engine"
description: "Agentic review for the age of agentic code."
readmeQualityOk: true
url: "https://github.com/laude-institute/rev-engine"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
topics: ["ai-agents", "code-review", "code-review-assistant", "github-action", "llm", "pull-requests", "reviewbench"]
stars: 31
forks: 7
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 7
recentReleases: 0
createdAt: "2026-10-07T17:37:15Z"
lastCommitAt: "2026-12-04T19:51:27Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 43
maintainers: ["nickjalbert", "rebekah-west", "keithah"]
openGraphImageUrl: "https://opengraph.githubassets.com/bd72ccc24dd12f0ae6331a137bf788f387f8e76227265fd9806a7c61594440e0/laude-institute/rev-engine"
---

**RevEngine** is a code reviewer you can run as a GitHub Action in your own repo.

[Install](https://github.com/laude-institute/rev-engine/blob/HEAD/docs/INSTALL.md) | [Example review](https://github.com/laude-institute/headlong/pull/155#pullrequestreview-5529766020) | [Another example](https://github.com/laude-institute/headlong/pull/150#pullrequestreview-5529787934) | [Benchmark results](https://github.com/laude-institute/rev-engine/blob/HEAD/docs/REVIEWBENCH.md#results) | [Announcement on X](https://x.com/LaudeInstitute/status/2111263666763116982)

> **Important**
>
> RevEngine is early work. Expect frequent changes. Each review costs money in model tokens, so use a model API key with a spending limit.

## Use it

1. Set up the Action with [docs/INSTALL.md](https://github.com/laude-institute/rev-engine/blob/HEAD/docs/INSTALL.md).
2. Comment `/review` on a pull request.
3. The findings come back as one review, with comments on the changed lines and a short summary that opens with merge advice.
