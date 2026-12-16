---
repo: "royosherove/superglass"
name: "superglass"
description: "Superglass is an MIT-licensed diagram editor for software architecture that runs on your own computer. Draw in your browser and flip to 3D. Simulate load to find the bottleneck. AI agents and scripts edit the same diagrams through a command line, an MCP server or an HTTP API, and the app shows each change live."
readmeQualityOk: true
url: "https://github.com/royosherove/superglass"
homepage: "https://superglass.dev"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [97]
topics: ["3d", "architecture-diagrams", "diagram-editor", "mcp-server", "software-architecture", "typescript", "3d-visualization", "ai-agents", "architecture-diagram", "aws-architecture"]
stars: 13
forks: 3
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 2
recentReleases: 5
createdAt: "2026-12-08T19:09:17Z"
lastCommitAt: "2026-12-16T07:51:06Z"
lastReleaseAt: "2026-12-16T03:24:44Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 62
maintainers: ["royosherove"]
openGraphImageUrl: "https://opengraph.githubassets.com/110eaf4a510ed32b989cec761393cf3f4a190d9ba10f3f8556bd06c2d7d65604/royosherove/superglass"
---

# Superglass

Website: https://superglass.dev

Superglass is a diagram editor for software architecture that runs on your own computer. Draw in your
browser, flip the diagram from 2D to 3D, and simulate load to find bottlenecks. AI agents and scripts
[edit the same diagrams](#use-it-from-the-command-line) through the command line, MCP or HTTP, and the app
shows each change live.

Superglass was built for designing software factories: systems where people and AI agents work together to
turn ideas into shipped software. Many of its built-in shapes are parts of such a factory, like AI agents,
decision models and LLM gateways, next to basics like services, databases and queues.

> Early software: tested on Linux with Node 26 only, and the commands, API and file format may still change.

## Quick start

You need [Node.js](https://nodejs.org) 22.12 or newer and a browser with WebGL.

```bash
npm install @inceptionstack/superglass
npx superglass start
```

The app opens in your browser at http://127.0.0.1:4317. `npx superglass stop` stops it.
