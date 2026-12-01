---
repo: "VuxSussy/Eclipse-Animator-MCP"
name: "Eclipse-Animator-MCP"
description: "MCP server that lets AI agents read and write Roblox animations for Eclipse Animator"
readmeQualityOk: true
url: "https://github.com/VuxSussy/Eclipse-Animator-MCP"
language: "Luau"
languages: ["Luau"]
languagePcts: [81]
stars: 9
forks: 3
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-10-15T10:52:00Z"
lastCommitAt: "2026-12-01T09:08:48Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 72
undervaluedScore: 22
maintainers: ["VuxSussy"]
openGraphImageUrl: "https://opengraph.githubassets.com/9ca0d6ae2dcc6ba3df438045f93da6f13f0e3e28c3c6459c4539638f92f69e66/VuxSussy/Eclipse-Animator-MCP"
---

# Eclipse Animator MCP

Describe a move, get a Roblox animation. This MCP server lets an AI agent create, enhance and import animations in the open Roblox Studio place.

```
AI agent ──stdio──> server.js ──HTTP 127.0.0.1:44755──> Studio plugin ──> Workspace.<Rig>.AnimSaves
                       │
                       └── video_pose.py (MediaPipe) for video import
```

This repo does **not** include Eclipse Animator or any of its code. You need your own licensed copy of the plugin.

> **Note**
>
> This is a helper that makes animating faster and easier. It does not fully replace animating by hand. Use it to block out a prototype quickly, then open the clip in Eclipse Animator and refine the timing, poses and details yourself.

## Showcase

These results come from one AI chat in one Studio session. The agent used this server's tools on two rigs: a phoenix with a 13-bone skinned mesh, and an R6 character standing in a corridor. Each frame is the Studio viewport, posed by `preview_animation` with `at`.
