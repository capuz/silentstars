---
repo: "laird/agents"
name: "agents"
description: "Agent protocols and configurations for SPARC development"
readmeQualityOk: true
url: "https://github.com/laird/agents"
language: "Shell"
languages: ["Shell", "Python"]
languagePcts: [63, 37]
stars: 5
forks: 3
openIssues: 27
closedIssues: 362
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2025-10-17T20:42:12Z"
lastCommitAt: "2026-12-07T10:04:05Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 98
undervaluedScore: 88
maintainers: ["laird"]
openGraphImageUrl: "https://opengraph.githubassets.com/d72b48e8cee098ce5e5f54af7fec5f28ab72ab25e4dabc852eefda91b0acbe33/laird/agents"
---

# Agent Protocols

This repo gives AI coding agents (Claude Code, Codex, Gemini, Droid and others) two plugins: ready-made workflows they follow to take on larger pieces of software work with less hand-holding. You install a plugin into your agent, run one of its commands in your project, and the agent works through the job step by step, testing as it goes and leaving a record of what it did (reports, plans, commits and issue comments).

The two plugins answer different questions.

### Modernize: "This codebase is out of date. Bring it up to standard."

Use Modernize when you have software that works but has fallen behind: an old framework version, dependencies that are no longer supported, known security vulnerabilities, thin tests or missing documentation. It upgrades that software until it is well tested, secure, documented, and running on current, well-supported dependencies.

It runs as a project in four stages:
