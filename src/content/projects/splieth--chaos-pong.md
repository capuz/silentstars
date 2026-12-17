---
repo: "splieth/chaos-pong"
name: "chaos-pong"
description: "It's Pong AND a chaos monkey – awesome!"
readmeQualityOk: true
url: "https://github.com/splieth/chaos-pong"
language: "Go"
languages: ["Go"]
languagePcts: [97]
topics: ["pong", "golang", "chaos-monkey", "game", "ebiten", "2d", "2d-game"]
stars: 6
forks: 1
openIssues: 23
closedIssues: 16
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2019-10-02T09:40:52Z"
lastCommitAt: "2026-12-17T10:21:43Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 87
undervaluedScore: 45
maintainers: ["splieth", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/c226a5515fbfd5f7ad3c75fd7f54e222de0cb6959d9429102da9da6909bad947/splieth/chaos-pong"
---

# chaos-pong

> A classic Pong game with a twist: lose a round and it wreaks havoc on your cloud infrastructure.

## Motivation

Chaos engineering is the practice of deliberately introducing failures into systems to build confidence in their resilience. Tools like Netflix's Chaos Monkey have shown that randomly terminating infrastructure can expose weaknesses before they cause real outages.

But chaos engineering can feel abstract and low-stakes when it's just a cron job running in the background. Chaos Pong makes it personal. Every missed ball triggers real destruction in your cloud account -- terminated EC2 instances, deleted EBS volumes, or whatever chaos actions you've configured. Suddenly, your Pong skills directly determine whether your infrastructure survives.

It's chaos engineering meets gamification: defend your cloud with your paddle.

## Features

- Classic two-player Pong with keyboard controls
- Multiplayer mode via WebSocket (server/client architecture)
- Configurable chaos actions triggered on score
- Multi-provider support (AWS, GCP) via a plugin-based provider system
- YAML configuration for providers, regions, and action selection
