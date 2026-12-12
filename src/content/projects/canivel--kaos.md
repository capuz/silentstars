---
repo: "canivel/kaos"
name: "kaos"
description: "A local-first multi-agent harness. Every agent runs in an isolated, auditable runtime backed by one SQLite file — a flight recorder for your fleet. Its memory self-tunes with use (neuroplasticity). And it is the only framework whose own mechanisms must pass pre-registered, falsifiable kill gates before they ship. Measured, not claimed."
readmeQualityOk: true
url: "https://github.com/canivel/kaos"
homepage: "https://canivel.github.io/kaos/"
language: "Python"
languages: ["Python"]
languagePcts: [92]
topics: ["harness", "harness-engineering", "multi-agent"]
stars: 11
forks: 2
openIssues: 24
closedIssues: 24
watchers: 0
contributors: 4
recentReleases: 5
createdAt: "2026-03-30T15:52:06Z"
lastCommitAt: "2026-12-12T21:23:28Z"
lastReleaseAt: "2026-12-12T16:35:56Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 64
maintainers: ["canivel"]
openGraphImageUrl: "https://opengraph.githubassets.com/3e3b48553475c6cf6e64d143a995dbfea777acd745ec4bf592e9cd7a7b0404f4/canivel/kaos"
---

KAOS is a coding harness that learns **deterministic checks** from your corrections. Switch from a frontier model to a local one and the same project checks still run. KAOS selects them automatically after edits.

## What happens when the next model makes the same mistake?

A reconnect delivers the same play twice. The scoreboard names the wrong winner. We tell GPT to count each play ID once. KAOS asks for a test and verifies that it fails twice on the old code and passes twice on the fix. A second correction adds a test for void plays.

In a fresh conversation we ask **local Qwen** to integrate a sample feed. Its scorer counts every play. We never mention the two rules. KAOS recognizes the project, runs both checks, sends the failures to Qwen and verifies the repair. The score goes from **102–99 to 98–99**.

A written reminder depends on the model following it. The tests run locally, even if the model overlooks the rule. Each new verified test extends what the project checks without adding another instruction to every prompt.
