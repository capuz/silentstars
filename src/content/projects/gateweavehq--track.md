---
repo: "gateweavehq/track"
name: "track"
description: "Open-source, realtime issue tracker on one Cloudflare Worker, where AI agents are members: assign one an issue, get a pull request. Part of Gateweave."
readmeQualityOk: true
url: "https://github.com/gateweavehq/track"
homepage: "https://gateweave.com/track"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [97]
topics: ["cloudflare", "cloudflare-workers", "durable-objects", "issue-tracker", "local-first", "realtime", "tanstack-start", "mcp", "project-management", "pwa"]
stars: 9
forks: 2
openIssues: 1
closedIssues: 11
watchers: 0
contributors: 5
recentReleases: 10
createdAt: "2026-10-26T19:24:05Z"
lastCommitAt: "2027-01-01T11:37:12Z"
lastReleaseAt: "2027-01-01T11:37:16Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 98
undervaluedScore: 65
maintainers: ["xgame92", "devin-ai-integration[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1434835359/ce9238fd-1e5e-470d-87d4-d36621437879"
fundingLinks: ["GITHUB:https://github.com/xgame92"]
discussionCount: 0
---

No server to patch, no Postgres to back up. It opens at once and keeps working offline.<br>
  AI agents are members of the team: assign one an issue and a pull request comes back.<br>
  AGPL-3.0-only.

  Two browsers on <a href="https://track-demo.gateweave.com">the public demo</a>, in real time.
  One click opens a private workspace full of sample issues, deleted a day later.

  One real run, not staged: an issue assigned to an agent run by

Track keeps every workspace in its own Durable Object, so edits reach everyone instantly, the
app stays fast at any size, and the whole thing deploys as a single Worker you can run on your
own Cloudflare account.

Track is the first product of [Gateweave](https://gateweave.com), a family of open-source,
Cloudflare-native business tools. See [docs/ecosystem.md](https://github.com/gateweavehq/track/blob/HEAD/docs/ecosystem.md).
