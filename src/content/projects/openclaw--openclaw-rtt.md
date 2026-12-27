---
repo: "openclaw/openclaw-rtt"
name: "openclaw-rtt"
description: "RTT timing measurements across OpenClaw npm releases."
readmeQualityOk: true
url: "https://github.com/openclaw/openclaw-rtt"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
stars: 37
forks: 10
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 24
recentReleases: 0
createdAt: "2026-05-01T08:29:22Z"
lastCommitAt: "2026-12-27T18:25:42Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 90
undervaluedScore: 41
maintainers: ["github-actions[bot]", "vincentkoc", "steipete"]
openGraphImageUrl: "https://opengraph.githubassets.com/5f1ae84f63a05604de70cc92a89fff9d19f05ebec5c3532e1e6fe10620676830/openclaw/openclaw-rtt"
fundingLinks: ["GITHUB:https://github.com/openclaw"]
---

# OpenClaw RTT

The [OpenClaw QA harness](https://github.com/openclaw/openclaw) sends a controlled message and times how long the reply takes to appear in the channel. This repository stores those measurements and generates the dashboards below.

```text
test driver → channel → OpenClaw gateway and agent → channel → observed reply
```

RTT includes API latency, polling, routing and the agent turn. `p50` and `p95` are the median and 95th percentile of successful samples. RSS measures peak process memory and can include QA startup costs. Compare releases within a channel because each channel has a different scenario and harness.

The [import guide](https://github.com/openclaw/openclaw-rtt/blob/HEAD/docs/data-imports.md) covers data layout, RSS backfills and recovering a retained report. A pending report holds later imports across all channels and surfaces.
