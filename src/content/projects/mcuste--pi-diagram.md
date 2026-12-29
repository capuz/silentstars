---
repo: "mcuste/pi-diagram"
name: "pi-diagram"
description: "Makes Pi and Oh My Pi agents actively explain complex topics with token-efficient D2 diagrams"
readmeQualityOk: true
url: "https://github.com/mcuste/pi-diagram"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [54, 46]
topics: ["coding-agent", "d2", "diagram", "oh-my-pi", "pi", "pi-package", "terminal"]
stars: 8
forks: 6
openIssues: 0
closedIssues: 3
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-08-21T17:31:33Z"
lastCommitAt: "2026-12-29T00:13:53Z"
lastReleaseAt: "2026-09-04T18:18:40Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 82
undervaluedScore: 38
maintainers: ["mcuste", "akashgagda", "OXplakhoa"]
openGraphImageUrl: "https://opengraph.githubassets.com/8fbf38474720f6e9e44c56d82e84b02892765d0f11f1d77a9364250c1d011f98/mcuste/pi-diagram"
---

# pi-diagram

An extension for the [Pi](https://github.com/earendil-works/pi) and
[Oh My Pi](https://github.com/can1357/oh-my-pi) terminal coding agents. It makes agents actively use
visual explanations instead of defaulting to walls of text. The model writes compact declarative
[D2](https://d2lang.com) source through one `diagram` tool. The extension renders that source as
Unicode in the terminal and as reusable SVG and PNG output.

If any of those names are new to you:

- **D2** is a declarative diagram language. Text such as `client -> gateway -> api` compiles to a
  laid-out diagram, and the same language covers containers, sequence diagrams, and SQL tables.
- **Pi** and **Oh My Pi** are terminal coding agents. An **extension** is an npm package they load
  at startup to add tools the model can call.

## Why

Coding agents explain spatial things in prose: "A calls B, B queues C, C writes D, D emits an event
back to A." The user rebuilds a graph in their head that the agent could have drawn. A fenced
Mermaid block moves the problem rather than solving it, because a terminal shows the source instead
of the picture.
