---
repo: "my-piper/piper"
name: "piper"
description: "Visual pipeline editor & runner for high load projects"
readmeQualityOk: true
url: "https://github.com/my-piper/piper"
homepage: "https://piper.my"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [90]
topics: ["ai", "pipelines", "visual"]
stars: 18
forks: 0
openIssues: 11
closedIssues: 561
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2025-03-05T21:33:59Z"
lastCommitAt: "2026-12-22T10:41:46Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 68
maintainers: ["slapshin"]
openGraphImageUrl: "https://opengraph.githubassets.com/f01c08345bfae834b8c6ca3053c9a3592810a991d095f5013d1091eeb27be0b3/my-piper/piper"
discussionCount: 7
---

# Piper – Visual AI Pipeline Builder ✨

**Design AI workflows visually, deploy them instantly ⚡**

Piper is an open-source builder for AI pipelines. Compose models and scripts
on a canvas, try them in a playground, and publish the result as an HTTP API
or as a tool for AI agents. Pipelines and nodes are plain YAML and JavaScript,
so everything you build stays readable, portable and versioned.

## Build pipelines on a canvas 🎨

Drag nodes onto the canvas, wire outputs to inputs and set defaults right on the
nodes. Each node is a small JavaScript `run` function: use one from the catalog
or write your own in the built-in editor.

- Inputs, nodes and outputs connected by typed flows
- Nodes from installed packages, or your own script inline
- Four execution types (rapid, regular, deferred, protracted) with their own
  concurrency, rate limits and timeouts
- A Deploy can be used as a node, so pipelines compose into bigger ones

## Run & test in the playground 🧪

Fill in the inputs and run. Every launch keeps its outputs, so the playground
doubles as a gallery of results.
