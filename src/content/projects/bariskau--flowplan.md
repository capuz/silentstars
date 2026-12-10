---
repo: "Bariskau/flowplan"
name: "flowplan"
description: "Visual plan board for AI coding agents — turn Claude Code, Codex, and MCP agent plans into interactive flow diagrams with dependency tracking and two-way  feedback."
readmeQualityOk: true
url: "https://github.com/Bariskau/flowplan"
language: "TypeScript"
languages: ["TypeScript", "Rust"]
languagePcts: [74, 20]
topics: ["developer-tools", "flow-diagram", "mcp", "plan-visualization", "ai-agent-planner", "ai-plan-workflow", "visual-planner", "workflow-visualizer"]
stars: 36
forks: 5
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-03-25T14:24:07Z"
lastCommitAt: "2026-12-10T18:43:20Z"
lastReleaseAt: "2026-04-04T02:53:02Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 89
undervaluedScore: 35
maintainers: ["Bariskau"]
openGraphImageUrl: "https://opengraph.githubassets.com/09bcc716fb91211ca0bac44dbc79813addaeb338d6db8fcddacf6dc4c50d48f9/Bariskau/flowplan"
---

Your agent reads the code, asks what it needs to know, and lays the work out as cards.<br />
  You shape the plan, check the proposed changes, then run one card or all of them.

---

## What it does

**Plan with your agent.** Describe a change on an empty canvas. The agent reads the project, asks a few questions with a recommended answer each, writes a short brief, and adds the cards. Nothing runs until you say so.

**Cards, in order.** Each card is one piece of work: Research, Planning, Create, Edit or Test. Dashed lines say which card waits for which, and a card shows *Ready* once everything it depends on is done.

**See the changes before they happen.** Cards list the files they will touch. Open one to read the proposal: a sentence, a snippet, an exact diff, or the whole file.

**Run with Claude Code, Codex or Antigravity.** Run one card, or the whole plan in dependency order. FlowPlan picks the folder and agent and warns about uncommitted files or unfinished dependencies first. The agent works in a terminal where you approve its actions.
