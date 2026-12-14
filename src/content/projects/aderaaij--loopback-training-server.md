---
repo: "aderaaij/loopback-training-server"
name: "loopback-training-server"
description: "Self-hosted running coach server with an MCP endpoint: Claude or ChatGPT plans your training from your Apple Health data and sends structured workouts to Apple Watch. Web dashboard included. Works with the Loopback iOS app."
readmeQualityOk: true
url: "https://github.com/aderaaij/loopback-training-server"
homepage: "https://loopback.ardenlab.dev/"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [70, 24]
topics: ["apple-watch", "fastapi", "healthkit", "mcp-server", "postgresql", "react", "running", "self-hosted", "training-plans", "workoutkit"]
stars: 12
forks: 3
openIssues: 2
closedIssues: 7
watchers: 1
contributors: 5
recentReleases: 5
createdAt: "2026-03-15T15:42:29Z"
lastCommitAt: "2026-12-14T09:52:47Z"
lastReleaseAt: "2026-11-27T11:10:49Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 95
undervaluedScore: 69
maintainers: ["aderaaij", "joaorua", "alexpablo"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1182492156/dceb26e1-ddb1-4b95-90c2-ece6410299ca"
---

# Loopback Server

**A self-hosted running coach for Claude, ChatGPT or another AI assistant.** The assistant you already use connects to the built-in MCP endpoint and does more than read your data: the training plan it writes becomes structured workouts on your Apple Watch, and each finished run comes back linked to the workout it was planned as. Loopback Server keeps your runs, sleep and recovery data from Apple Health next to your plans, and a web dashboard shows the same data to athletes and admins.

It is the server half of **Loopback – Running Coach**, an open-source app for iPhone and Apple Watch.

**Website: [loopback.ardenlab.dev](https://loopback.ardenlab.dev/)**

Built with FastAPI, PostgreSQL, SQLAlchemy, and React. The MCP (Model Context Protocol) endpoint is part of the same container and needs no setup of its own.
