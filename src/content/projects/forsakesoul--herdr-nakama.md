---
repo: "forsakesoul/herdr-nakama"
name: "herdr-nakama"
description: "Nakama — a native Herdr plugin that builds, initializes and restores Owner / Worker / Advisor coding-agent teams."
readmeQualityOk: true
url: "https://github.com/forsakesoul/herdr-nakama"
homepage: "https://forsakesoul.github.io/herdr-nakama/"
language: "Go"
languages: ["Go"]
languagePcts: [96]
topics: ["ai-agents", "coding-agents", "herdr", "herdr-plugin"]
stars: 5
forks: 0
openIssues: 3
closedIssues: 8
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-06T16:45:58Z"
lastCommitAt: "2026-12-03T02:57:07Z"
lastReleaseAt: "2026-11-25T08:09:59Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 94
undervaluedScore: 61
maintainers: ["forsakesoul", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1448508269/1b3e43aa-ba48-4342-b4a7-564dc7a1df27"
---

# Nakama

English | [简体中文](https://github.com/forsakesoul/herdr-nakama/blob/HEAD/README.zh-CN.md) | [日本語](https://github.com/forsakesoul/herdr-nakama/blob/HEAD/README.ja.md)

Turn several coding agents in [Herdr](https://herdr.dev) into a team with clear roles: one Owner designs and accepts the work, 1–4 Workers implement it, and 0–4 optional Advisors review it independently. Nakama is a native Herdr plugin that creates the team, initializes it, adds or removes members mid-task, and brings the same team back after a computer or Herdr restart.

https://github.com/user-attachments/assets/861b71da-e0f5-4123-bc7f-5a1b3bc27bec

▶ 109-second usage video · [中文版](https://github.com/user-attachments/assets/f2b21f2f-da61-4832-9113-158efeb8f4ec) · [Project page](https://forsakesoul.github.io/herdr-nakama/)

## Nakama at a glance

Each member runs in its own pane within the same Herdr tab; role responsibilities are defined by prompts and a shared collaboration protocol, and each Worker edits only its own non-overlapping scope. See below for operating instructions and recovery conditions.
