---
repo: "MeatBunny/TerraInvictaMCP"
name: "TerraInvictaMCP"
description: "MCP server that lets an AI coding agent drive and test a live game: launch it, load campaigns, run the clock, and verify mod data in Terra Invicta."
readmeQualityOk: true
url: "https://github.com/MeatBunny/TerraInvictaMCP"
language: "C#"
languages: ["C#", "Python"]
languagePcts: [52, 45]
stars: 5
forks: 1
openIssues: 0
closedIssues: 12
watchers: 0
contributors: 3
recentReleases: 1
createdAt: "2026-08-26T02:33:48Z"
lastCommitAt: "2026-12-25T03:51:33Z"
lastReleaseAt: "2026-12-25T03:51:38Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 27
maintainers: ["MeatBunny", "Laurentiu-Andronache"]
openGraphImageUrl: "https://opengraph.githubassets.com/9be9fdc60cda790fad7be3d02fda5fc0222b8d676ce7defd70738aa15a0a40b1/MeatBunny/TerraInvictaMCP"
---

# TerraInvictaMCP

This is an MCP server for Terra Invicta. An AI coding agent (Claude Code,
OpenCode, Antigravity, or any other MCP client) uses it to control the game.
The agent can start the game, load and create campaigns, run the clock,
resolve battles, and take screenshots. It can also compare an installed mod
with the data that the running game holds. The main use is mod testing. A
test shows whether every value that a mod sets reached the game, and whether
its references resolve. It also shows whether its text localizes, and whether
it conflicts with the other enabled mods.

It has two parts. A DLL runs inside the game and serves a local TCP socket.
A Python MCP server makes that socket available to the agent as tools. You
do not need a compiler, because the release zip includes the DLL.

For work on the mod itself, see [Developing this mod](#developing-this-mod).

## What it can do

When the agent is connected, it can carry out these requests:
