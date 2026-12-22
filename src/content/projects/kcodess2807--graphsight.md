---
repo: "Kcodess2807/graphsight"
name: "graphsight"
description: "Project memory for coding agents: GitHub history as a typed graph, plus a tracer that shows what your agent retrieved and what it used."
readmeQualityOk: true
url: "https://github.com/Kcodess2807/graphsight"
homepage: "https://graphsight.vercel.app"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [58, 40]
stars: 6
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-06-02T07:11:47Z"
lastCommitAt: "2026-12-22T20:11:00Z"
lastReleaseAt: "2026-12-22T20:03:19Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 85
undervaluedScore: 55
maintainers: ["Kcodess2807"]
openGraphImageUrl: "https://opengraph.githubassets.com/2c92d1007a401411d65a284a330293c294af42010ea8b772c8bb37836bd429cc/Kcodess2807/graphsight"
---

# Graphsight

**Project memory for coding agents.** Your agent can read the code. Graphsight tells it who changed
it, in which PR, to fix which issue, and what your team said about it.

- **Read from GitHub's records, not guessed.** Authors, reviews, touched files and "Fixes #12"
  become typed links in a graph. No LLM builds it.
- **A source on every fact.** What your team told the agent stays marked as remembered, with where
  it came from. It can't overwrite what GitHub says.
- **Takes more than GitHub.** Add Jira tickets, Slack threads or anything else as JSON, and they join
  the same graph.
- **Local.** One file on your disk. No account, no API key, no telemetry.

[Try it in the browser](https://graphsight.vercel.app/demo) ·
[Use it in your agent](#use-it-in-claude-code-cursor-or-any-mcp-client) ·
[Add Jira or Slack](#bring-in-jira-slack-linear-or-anything-else) ·
[From Python](#use-it-from-python) ·
[See what your agent retrieved](#see-what-your-agent-retrieved-and-what-it-used) ·
[Does it work?](#does-it-work)

## Use it in Claude Code, Cursor or any MCP client

You need [uv](https://docs.astral.sh/uv/getting-started/installation/). In Claude Code, install the plugin:
