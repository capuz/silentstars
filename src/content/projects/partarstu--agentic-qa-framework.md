---
repo: "partarstu/agentic-qa-framework"
name: "agentic-qa-framework"
description: "Agentic Framework which automates Software Testing Processes"
readmeQualityOk: true
url: "https://github.com/partarstu/agentic-qa-framework"
language: "Python"
languages: ["Python"]
languagePcts: [83]
topics: ["a2a", "ai-agents", "ai-agents-automation", "ai-agents-framework", "mcp", "quality-assurance", "quality-engineering", "software-testing", "software-testing-tools", "software-testing-with-ai"]
stars: 39
forks: 10
openIssues: 0
closedIssues: 1
watchers: 2
contributors: 2
recentReleases: 2
createdAt: "2025-07-17T19:31:34Z"
lastCommitAt: "2026-12-13T18:13:42Z"
lastReleaseAt: "2026-11-22T16:02:27Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 83
undervaluedScore: 43
maintainers: ["partarstu"]
openGraphImageUrl: "https://opengraph.githubassets.com/2884ce57ebc7abeaaec23c2be477651eb105c975cf9a250377da6a7a01282440/partarstu/agentic-qa-framework"
---

# QuAIA™ - Quality Assurance with Intelligent Agents

This repository contains QuAIA™ as one multi-module Maven project: the orchestrator, which receives Jira webhooks and the requests of its dashboard and runs the review, design and execution workflows; the A2A agents it routes the work to (requirements review, test case design, incident creation, UI and API test execution); and the services they share (RAG sync, prompt guard, embedding). Every agent and service is built on the shared `agent_core` library with LangChain4j, Avaje Inject, Javalin and the A2A Java SDK, uses one configuration scheme and one structured log layout, and talks to the others over A2A or HTTP.

## Demo

Watch a demo of the UI and API test execution agents running as a part of QuAIA™ in action:

[QuAIA™ Framework Demo](https://youtu.be/LUf6ydlKfIU)

## Project Structure

The project is organized into the following modules:
