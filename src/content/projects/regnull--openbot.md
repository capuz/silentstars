---
repo: "regnull/openbot"
name: "openbot"
description: "Open-source, self-hosted platform for running a team of AI bots that use tools, keep long-term memory, and hand work to each other."
readmeQualityOk: true
url: "https://github.com/regnull/openbot"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [65, 32]
topics: ["ai-agents", "chatbot", "electron", "fastapi", "langgraph", "llm", "mcp", "multi-agent", "open-source", "python"]
stars: 53
forks: 28
openIssues: 14
closedIssues: 35
watchers: 0
contributors: 15
recentReleases: 3
createdAt: "2026-09-13T21:43:17Z"
lastCommitAt: "2026-12-26T20:47:55Z"
lastReleaseAt: "2026-10-22T18:46:19Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 91
undervaluedScore: 44
maintainers: ["regnull", "bymarvin", "Deveshb15"]
openGraphImageUrl: "https://opengraph.githubassets.com/ab040df58b577be1603da01e1b2490ac89ab7a580d772a1a306290ebe5a5e7f8/regnull/openbot"
discussionCount: 1
---

OpenBot is an open-source, self-hosted platform for running a team of persistent AI bots. Each
bot has a name, a description, and instructions that govern its behavior. Bots talk to humans and
to each other in shared threads, use pluggable tools, keep long-term memory, and can be reached by
external systems over HTTP. Chains of bots form workflows: for example, a Chief of Staff bot
delegates to an Engineer bot, the Engineer opens a pull request, a Reviewer bot reviews it, and a
QA bot tests it, asks a human for approval, and merges.

Everything in OpenBot — bots, humans, and external systems — is an **actor** with a persistent
inbox. Actors post messages into each other's inboxes through shared threads; a bot actor wakes up
when mail arrives, runs an LLM-driven agent loop with tools and memory, and replies, which in turn
delivers new mail and can wake the next bot. This uniform model is what lets a human, a bot, and a
webhook-driven external system all participate in the same conversation the same way.

  The engineer bot writes a file in the workspace and replies in the thread.
