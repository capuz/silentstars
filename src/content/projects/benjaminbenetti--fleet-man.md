---
repo: "BenjaminBenetti/fleet-man"
name: "fleet-man"
description: "Fleet Manager for devcontainer workspaces - simple and easy."
readmeQualityOk: true
url: "https://github.com/BenjaminBenetti/fleet-man"
language: "Go"
languages: ["Go"]
languagePcts: [77]
stars: 5
forks: 3
openIssues: 5
closedIssues: 88
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-03-25T06:23:39Z"
lastCommitAt: "2026-12-12T21:30:19Z"
lastReleaseAt: "2026-03-27T06:23:02Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 95
undervaluedScore: 69
maintainers: ["BenjaminBenetti", "shawn-vincent-well"]
openGraphImageUrl: "https://opengraph.githubassets.com/dadc39eda2340c4d52b78b733248f55facc9bdeceb59628958ff7e8590cf4d21/BenjaminBenetti/fleet-man"
discussionCount: 1
---

# fleet-man

Fleet manages coding agents in isolated devcontainers from a desktop GUI, TUI, or CLI. The `fleet-admiral` skill, added to Claude Code on install, helps coordinate parallel development.

## Customize Anything

## What problem does `fleet` solve? 

I made this tool to solve my own problem, and hopefully yours as well. 
I wanted a tool that allowed the following.

1. Running unlimited parallel agents that don't step on each other. I mean 
this in a way beyond the `git worktree` I don't want ports to step on each 
other, I don't want one agent deleting the whole computer to step on another agent. I want full isolation. 
2. Use my claude code (or any agent you want) subscription at the subscription 
price! Many similar tools exist to this, but require you to pay API rates. This 
tool just uses terminals so you will never need to pay API rates.
3. Not need to constantly setup new environments for agents. Environments need 
automated setup.
4. Give me a one screen dashboard to manage all my agents, including knowing 
when they need attention.
