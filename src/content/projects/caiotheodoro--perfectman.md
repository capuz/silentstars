---
repo: "caiotheodoro/perfectman"
name: "perfectman"
description: "Social simulation experiment with the goal is to make AI personas feel like people: noticing unevenly, replying late, lurking, masking, forming private alliances, misreading silence, and creating emergent social drama."
readmeQualityOk: true
url: "https://github.com/caiotheodoro/perfectman"
homepage: "https://web-pi-ruddy-43.vercel.app"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [97]
topics: ["llm-agents", "multi-agent", "social-simulation", "typescript"]
stars: 12
forks: 3
openIssues: 2
closedIssues: 63
watchers: 0
contributors: 6
recentReleases: 1
createdAt: "2026-05-23T03:46:36Z"
lastCommitAt: "2026-12-03T02:54:02Z"
lastReleaseAt: "2026-09-06T00:32:53Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 59
maintainers: ["caiotheodoro", "devin-ai-integration[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/c2014201156a06c52a38f535992168b0e9953725265450e6de1226d336b6b0b0/caiotheodoro/perfectman"
---

[What this is](#what-this-is) · [Quickstart](#quickstart) · [Run it free](#running-with-a-real-model-for-free) · [Behavior tests](#behavior-tests) · [Architecture](#architecture) · [Open questions](#status--open-questions)

**[Install and run →](#quickstart)**

Perfectman is a social-simulation engine: fictional characters share chat
channels and decide for themselves when to speak. Agents do not take fixed
turns. Each one runs an internal model of attention and emotion to pick an
action, and silence is a valid pick. The engine decides when an agent gets a
turn; the language model then picks what the turn is (a message, a reaction,
a private channel, or silence) and writes the words.
