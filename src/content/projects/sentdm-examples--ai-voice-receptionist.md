---
repo: "sentdm-examples/ai-voice-receptionist"
name: "ai-voice-receptionist"
description: "AI voice receptionist with SMS confirmation on Sent Voice (Python)"
readmeQualityOk: true
url: "https://github.com/sentdm-examples/ai-voice-receptionist"
homepage: "https://docs.sent.dm"
language: "Python"
languages: ["Python"]
languagePcts: [92]
topics: ["fastapi", "llm", "python", "render", "sent", "sent-dm", "sms-api", "vercel", "voice-agent", "voice-ai"]
stars: 6
forks: 9
openIssues: 5
closedIssues: 4
watchers: 0
contributors: 7
recentReleases: 0
createdAt: "2026-11-30T18:31:56Z"
lastCommitAt: "2026-12-22T08:52:40Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 82
undervaluedScore: 47
maintainers: ["parv15", "dependabot[bot]", "adeev-mardia"]
openGraphImageUrl: "https://opengraph.githubassets.com/fbf2a2e82dcc06e461ed378cc08b83121aad141e23c3dc6cee9ffbe2e9332c4c/sentdm-examples/ai-voice-receptionist"
---

# AI voice receptionist

An after hours maintenance line for property managers. A tenant calls a Sent number. The assistant says it is an AI, asks four safety questions, logs a work order with an urgency and texts the ticket number through the Sent API. An emergency is put through to the on-call number. Sent does speech to text and text to speech, a language model of your choice drives the conversation, and the app enforces the safety and triage rules in code, so a prompt change cannot remove them.

The same code runs in two modes. Always on (Render, Docker): the app connects out to Sent. Serverless (Vercel): Sent connects in to the app for each call.

Key Sent integration files:
