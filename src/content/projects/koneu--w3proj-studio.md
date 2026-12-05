---
repo: "koneu/w3proj-studio"
name: "w3proj-studio"
description: "Open-source, extensible map editor for Warcraft III: Git-friendly unpacked projects, packing as a release step, extensions and MCP tools for AI. Built with Rust and Tauri."
readmeQualityOk: true
url: "https://github.com/koneu/w3proj-studio"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [63, 20]
topics: ["modding", "modding-tools", "warcraft", "warcraft-3", "warcraft-iii", "warcraft3", "jass", "vjass"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 5
createdAt: "2026-11-05T21:09:38Z"
lastCommitAt: "2026-12-05T19:35:12Z"
lastReleaseAt: "2026-12-05T00:29:04Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 55
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/4dccc6de040c19765025fd7f9ec075963142824ca12f0a13b728a3bf8cc88f64/koneu/w3proj-studio"
---

# W3Proj Studio

A remake of the Warcraft III World Editor, built with Rust and Tauri. It opens existing maps and
creates new ones, with its own terrain, object, trigger, sound and import editors.

Two things work differently from the original. A map lives in an unpacked project folder that
you can keep in git, and packing to `.w3x` is the last step before release. And nearly everything
is an extension, in the style of VS Code, so you can add to it or replace parts of it. AI clients
can also work on a map through a built-in MCP server.

It's a work in progress. Plenty of it hasn't been checked against the game yet.

This is an unofficial project, not affiliated with or endorsed by Blizzard Entertainment.
Warcraft is a trademark of Blizzard Entertainment. You need your own installed copy of the game.

## Features

**[Try the UI in your browser](https://koneu.github.io/w3proj-studio/)** (a demo with made-up data: no maps, no terrain).

What the World Editor doesn't have:

- **AI integration.** Performance and cost heavily depend on provided guides and used models. Examples were done with built-in guides and Claude Opus 5.5.

    **Example Forestpath:**
