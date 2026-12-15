---
repo: "sh3lan93/glight"
name: "glight"
description: "Greenlight (glight): a host-agnostic CLI for AI-driven mobile QA automation. Any AI agent drives an Android or iOS device, records scenarios and replays them agent-free."
readmeQualityOk: true
url: "https://github.com/sh3lan93/glight"
homepage: "https://sh3lan93.github.io/glight/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [93]
topics: ["mobile-qa", "mobile-test-automation", "ai-agents", "android", "cli", "e2e-testing", "glight", "greenlight", "ios", "claude-code"]
stars: 12
forks: 1
openIssues: 14
closedIssues: 215
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-02-10T14:59:04Z"
lastCommitAt: "2026-12-15T14:05:16Z"
lastReleaseAt: "2026-03-27T16:44:46Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 98
undervaluedScore: 66
maintainers: ["sh3lan93", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1154586187/de54e6a9-27c2-4030-818b-d027f1c44213"
---

# Greenlight

Greenlight is a command-line tool that lets an AI coding agent write and run UI tests for Android and iOS apps on a device, emulator or simulator. Its command is `glight`, and it drives the device through [mobile-mcp](https://github.com/mobile-next/mobile-mcp).

Greenlight was called `mobile-automator` (command `mauto`) before 2.0. To move a 1.x project over, see [Upgrade to 2.0](https://sh3lan93.github.io/glight/guides/upgrade-to-2/).

*Left: the app on an iPhone simulator. First, an agent (Claude Code here; any supported agent works) turns a plain-language request into a scenario. Then `glight run` replays that scenario with no agent: 16 steps and 9 assertions pass. The video is sped up.*

On a React Native app we do not control, Notesnook, Greenlight replayed 11 agent-free scenarios, 5 runs each: 55/55 runs passed on the default engine, 0 flaky ([case study](https://sh3lan93.github.io/glight/case-studies/notesnook/)).

From `npm i -g glight-cli` to the first passing `glight run`, an agent following the Quick Start took a median of 1.6 minutes, with the device booted and the app installed ([benchmark](https://sh3lan93.github.io/glight/case-studies/benchmark/)).
