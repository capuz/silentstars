---
repo: "vaportown/vapor"
name: "vapor"
description: "Send coding agents a task from your menu bar, and keep working when a subscription hits its limit. The CLI and local service for Claude Code, Codex and Antigravity."
readmeQualityOk: true
url: "https://github.com/vaportown/vapor"
homepage: "https://vapor.town"
language: "Rust"
languages: ["Rust"]
languagePcts: [92]
topics: ["ai-agents", "antigravity", "claude-code", "cli", "codex", "coding-agents", "formal-verification", "lean4", "rex", "rust"]
stars: 9
forks: 0
openIssues: 1
closedIssues: 6
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-12-04T16:52:10Z"
lastCommitAt: "2026-12-18T15:08:53Z"
lastReleaseAt: "2026-12-07T08:16:24Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 97
undervaluedScore: 60
maintainers: ["hraness"]
openGraphImageUrl: "https://opengraph.githubassets.com/aae95e39223ab9360173ca1fee39ba68080d0e7cec9639c9e1a2f5d9e78a7223/vaportown/vapor"
---

Run Claude Code, Codex, and Antigravity on macOS or Linux. Vapor picks a subscription at launch and can start a fresh session in the same pane at a limit.
  ·
  ·
  ·
  ·
  ·
  ·
  ·
  ·
  ·
  ·

## How Vapor routes sessions

Vapor can choose the subscription with less weekly allowance left. Here's how to see which limit matters when you have two Claude Code subscriptions on one machine.

```sh
vapor harness status
vapor claude
```

You choose the client. The local service (`vapord`) selects an eligible subscription configured on this machine, called a **harness**.

Suppose both harnesses have half a week until reset. Both are healthy, idle, and eligible for a Frontier session, the tier requested by `vapor claude`. Use the default routing settings with no scheduled Mission work.

| Harness | Five-hour allowance used | Weekly allowance used |
| --- | ---: | ---: |
| A | 90% | 10% |
| B | 20% | 60% |

**Vapor picks B.** At 90% use of the five-hour allowance, A falls behind B. Change A's reading to 89% and Vapor picks A. With both harnesses below the five-hour threshold, A has more of its weekly allowance left than it needs to keep pace until reset.
