---
repo: "bitomule/mav"
name: "mav"
description: "Deterministic iOS app validation CLI for AI coding agents."
readmeQualityOk: true
url: "https://github.com/bitomule/mav"
homepage: "https://blog.bitomule.com"
language: "Go"
languages: ["Go"]
languagePcts: [97]
topics: ["accessibility", "agents", "ai-agents", "appium", "automation", "claude-code", "cli", "ios", "mobile-testing", "swift"]
stars: 10
forks: 0
openIssues: 4
closedIssues: 15
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-05-02T13:51:26Z"
lastCommitAt: "2026-12-27T15:28:31Z"
lastReleaseAt: "2026-05-05T07:56:41Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 93
undervaluedScore: 48
maintainers: ["bitomule"]
openGraphImageUrl: "https://opengraph.githubassets.com/1909c9ce4ca3cc3a8d71bd0d1353c86a8fb23511b6d790c7384e2932bd0ceaec/bitomule/mav"
---

# MAV

The iOS and macOS control plane for AI coding agents: one command surface, native
drivers underneath, and evidence your agent can hand back to a human.

Mobile Agent Verifier (`mav`) is the interface between an agent and Apple platforms:
iOS simulators, physical devices, and macOS apps. The
agent asks for intent-level operations like `ui tree`, `tap`, `pinch`,
`network start`, or `evidence report`; MAV routes each operation to the best
native backend available on that target, records what happened, and returns a
compact result the next turn can act on.

Most MAV commands execute one concrete operation. For a bounded objective,
`mav goal "<objective>"` can observe, choose one operation and target at a time,
act, and verify a caller-declared success condition.

```sh
mav goal "open the project details" --mode navigation --succeeded-when 'title:"Project details"'
mav goal 'Enter "Sample" in the Name field' --succeeded-when 'value:"name=Sample"'
```
