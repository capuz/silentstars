---
repo: "libtmux/libtmux-ts"
name: "libtmux-ts"
description: "Typed tmux library for Node.js, Bun, TypeScript. Alpha."
readmeQualityOk: true
url: "https://github.com/libtmux/libtmux-ts"
homepage: "https://libtmux.org/en/ts/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["ai-agents", "bun", "mcp", "model-context-protocol", "multiplexer", "nodejs", "terminal", "terminal-automation", "tmux", "typescript"]
stars: 6
forks: 0
openIssues: 92
closedIssues: 54
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-08-15T13:03:13Z"
lastCommitAt: "2026-12-06T12:29:29Z"
lastReleaseAt: "2026-11-22T19:18:37Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 82
undervaluedScore: 56
maintainers: ["tony"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1335092178/ea474739-e71b-404d-a243-0b0a4f9834dc"
---

# libtmux for TypeScript

**Typed control of tmux for Node.js, Bun, and TypeScript — immutable snapshots,
declarative queries, and zero runtime dependencies.**

Drive a running tmux server from agents, workspace launchers, test harnesses,
and dashboards: read the whole server once into an
[immutable snapshot][ref-server-snapshot], query it as typed data with
[`Selection.where`][ref-selection-where], batch mutations with
[`Server.batch`][ref-server-batch], and subscribe to events with
[`Server.watch`][ref-server-watch].

With npm:

```console
$ npm install libtmux
```

With pnpm:

```console
$ pnpm add libtmux
```

With Yarn:

```console
$ yarn add libtmux
```

With Bun:

```console
$ bun add libtmux
```
