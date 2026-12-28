---
repo: "sandrich/headroom"
name: "headroom"
description: "macOS menu bar stats with live graphs: CPU, GPU, memory, battery, plus Claude Code and Grok plan limits and token usage."
readmeQualityOk: true
url: "https://github.com/sandrich/headroom"
language: "Swift"
languages: ["Swift"]
languagePcts: [99]
stars: 28
forks: 6
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 5
recentReleases: 10
createdAt: "2026-10-12T14:26:42Z"
lastCommitAt: "2026-12-28T14:21:46Z"
lastReleaseAt: "2026-12-12T07:18:37Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 87
undervaluedScore: 44
maintainers: ["sandrich", "sancag", "masquare"]
openGraphImageUrl: "https://opengraph.githubassets.com/d9532eb6d51db0a4ac98a816fbe2ca649ad3985bbf3f9b2b77d777ce61198b59/sandrich/headroom"
---

# Headroom

A tiny macOS menu bar app that shows how much headroom you have left: on your machine (CPU, GPU, memory, battery, network) and on your AI coding plans (Claude Code, Codex, Antigravity, Grok, OpenCode), plus your Claude spend on AWS Bedrock.

One compact, native-looking item in the menu bar. Click it for a dashboard with live graphs; hover an item to see what is using it.

## Features

**Menu bar**
- One line, monochrome by default (tinted by macOS like every other menu bar item), or optional colored mode with amber/red alerts as usage climbs (`Settings > Show in menu bar > Colors`)
- CPU and GPU with live sparklines, memory, battery, network upload/download speed
- Claude Code limits as slim gauges (5h session when the plan has one, weekly, per-model weekly such as Sonnet or Fable)
- Grok credits, Codex limits and Antigravity model quota gauges
- Each item can be switched on or off; sampling every 0.5 to 5 seconds

**Hover**
- CPU, GPU, memory, battery, network: top apps (helper processes are grouped under their app)
- Claude, Grok, Codex, Antigravity: exact limit percentages and reset times
