---
repo: "jordanhubbard/mac"
name: "mac"
description: "Multi-agent coordinator"
readmeQualityOk: true
url: "https://github.com/jordanhubbard/mac"
language: "Python"
languages: ["Python"]
languagePcts: [92]
stars: 16
forks: 3
openIssues: 0
closedIssues: 13
watchers: 1
contributors: 6
recentReleases: 0
createdAt: "2026-05-18T02:54:02Z"
lastCommitAt: "2026-12-07T09:46:44Z"
lastReleaseAt: "2026-09-06T08:18:40Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 100
undervaluedScore: 50
maintainers: ["jordanhubbard"]
openGraphImageUrl: "https://opengraph.githubassets.com/103ac5e65d04118ecb80e417ecd476ff873bbb453461ea1c80a1457def7a9648/jordanhubbard/mac"
---

# mac

Multi-agent coordinator control plane.

`mac` is a clean-room control plane for fleets of AI agents. It is designed to
sit underneath Hermes, the human-facing agent runtime.

The human-facing runtime owns conversation, personality, adaptive memory,
skills, and messaging gateways. `mac` owns durable operational truth: tasks,
leases, routing, reviews, evidence, secrets, runtime manifests, and audit
trails. Hermes is the only human interface and chat gateway
(`gateway_impl: hermes`). Internal agents may share a stable public identity.

The goal is to let a user talk to an agent with a real
personality and memory, then let that agent create durable work that a broader
fleet can execute, review, publish, and recover.
