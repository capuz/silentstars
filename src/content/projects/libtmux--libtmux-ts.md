---
repo: "libtmux/libtmux-ts"
name: "libtmux-ts"
description: "Typed tmux library for Node.js, Bun, TypeScript. Alpha."
readmeQualityOk: true
url: "https://github.com/libtmux/libtmux-ts"
homepage: "https://libtmux.org/ts/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["ai-agents", "bun", "mcp", "model-context-protocol", "multiplexer", "nodejs", "terminal", "terminal-automation", "tmux", "typescript"]
stars: 7
forks: 1
openIssues: 10
closedIssues: 230
watchers: 0
contributors: 1
recentReleases: 7
createdAt: "2026-08-15T13:03:13Z"
lastCommitAt: "2026-12-28T12:34:41Z"
lastReleaseAt: "2026-12-19T04:14:52Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 67
maintainers: ["tony"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1335092178/ea474739-e71b-404d-a243-0b0a4f9834dc"
---

# libtmux for TypeScript

**Read and control tmux from TypeScript or JavaScript on Node.js and Bun.**

The library has no runtime dependencies. For the MCP server, YAML builder
or `tmux-workspace` command, [choose a package](#packages).

```console
$ npm install libtmux
```

With Bun, run `bun add libtmux`. See [all install commands](https://github.com/libtmux/libtmux-ts/blob/HEAD/packages/libtmux/README.md).

- [Node.js](https://nodejs.org) 22 or newer, or [Bun](https://bun.sh) 1.3.14 or
  newer, in TypeScript 5.7+ or plain ESM JavaScript.
- Runs on Linux, including WSL. macOS is supported on a best-effort basis,
  and CI coverage for it is highly limited.
