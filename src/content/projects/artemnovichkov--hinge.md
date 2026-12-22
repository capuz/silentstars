---
repo: "artemnovichkov/hinge"
name: "hinge"
description: "Control the hinge angle of iPhone Duo Simulator from the CLI or AI agents"
readmeQualityOk: true
url: "https://github.com/artemnovichkov/hinge"
homepage: "https://artemnovichkov.com"
language: "Shell"
languages: ["Shell", "Objective-C"]
languagePcts: [67, 33]
topics: ["agent-skills", "claude-code", "cli", "developer-tools", "foldable", "foldable-iphone", "hinge", "ios", "ios-simulator", "ios27"]
stars: 48
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 5
createdAt: "2026-09-19T10:55:45Z"
lastCommitAt: "2026-12-22T20:20:12Z"
lastReleaseAt: "2026-12-22T20:20:15Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 81
undervaluedScore: 32
maintainers: ["artemnovichkov", "github-actions[bot]", "jeffy-w"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1377044739/7291a06f-f620-4585-9dc0-454949ca8672"
fundingLinks: ["GITHUB:https://github.com/artemnovichkov"]
---

Let coding agents like Claude Code and Codex fold iPhone Duo while they build and verify your app. `hinge` ships as an [Agent Skill](https://agentskills.io) with a bundled CLI.

Ask the agent things like:

- *"Fold the simulator to 90° and take a screenshot of each display."*
- *"Check how the onboarding screen looks on the cover and on the inner display."*
- *"Unfold the simulator, rotate it to landscape, and verify the sidebar layout."*

## Why

Xcode's Device Hub has a hidden hinge slider (hold Option), but nothing scriptable can fold the device, so an agent has no way to test the inner display. Worse, the closest tools exit 0 and change nothing, so an agent carries on as if they worked:
