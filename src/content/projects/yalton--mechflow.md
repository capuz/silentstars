---
repo: "Yalton/mechflow"
name: "mechflow"
description: "Systems modelling and analysis for game design: economies and mechanic maps, with simulation, balance search, and an MCP server for agents. Based on Machinations."
readmeQualityOk: true
url: "https://github.com/Yalton/mechflow"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
topics: ["game-design", "game-economy", "machinations", "mcp", "simulation", "systems-design"]
stars: 36
forks: 6
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-01T21:52:34Z"
lastCommitAt: "2026-12-29T22:32:19Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 72
undervaluedScore: 16
maintainers: ["Yalton"]
openGraphImageUrl: "https://opengraph.githubassets.com/5e30435d3ff8ea26de1ab7968ba8f8e80cff37a3f09422c642aa40d5a4105e7a/Yalton/mechflow"
---

# mechflow

Mechflow is a systems modelling and analysis tool for game designers. You
describe a game economy or a map of interacting mechanics in a YAML file, and
mechflow shows it as a live graph. It finds feedback loops, bottlenecks and
missing interactions, simulates the economy, and searches for the strategies
and combinations that break your balance.

The economy side is based on Machinations, Joris Dormans' visual language for
game economies. mechflow's pools, sources, drains, converters, gates and
registers, and its step-by-step simulation, follow Machinations and its formal
subset, Micro-Machinations. See [Acknowledgements](#acknowledgements).

It runs as a local web app, and also as an [MCP](https://modelcontextprotocol.io)
server, so an AI agent can build and analyse the same models you edit in the
browser. Both work on plain YAML files in one folder, and changes from either
side show up in the other within about a second.
