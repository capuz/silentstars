---
repo: "vznjs/vx"
name: "vx"
description: "Task orchestration you own. Correct, sandboxed, extensible. No cloud, no account, no paywall."
readmeQualityOk: true
url: "https://github.com/vznjs/vx"
homepage: "https://vznjs.github.io/vx/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
topics: ["bazel", "build-cache", "build-system", "build-tool", "bun", "ci", "ci-cd", "developer-tools", "incremental-builds", "javascript"]
stars: 13
forks: 1
openIssues: 0
closedIssues: 5
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-05-11T06:31:00Z"
lastCommitAt: "2026-12-10T18:12:44Z"
lastReleaseAt: "2026-06-16T09:18:42Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 56
maintainers: ["Exelord"]
openGraphImageUrl: "https://opengraph.githubassets.com/99c3cd43c32184e7945cf7c6886f609c217aa3cc89e792f1658c3d9b30eaf1e4/vznjs/vx"
discussionCount: 1
---

vx is a task orchestrator. It runs your tasks in the right order, many at once,<br>
  and never does the same work twice.

  JavaScript support comes from plugins, and any other system can hook in the same way.<br>
  No cloud, no account, no paywall.

Above: a real run. `@demo/web` uses `@demo/ui`, so ui builds first. The
second run finds nothing changed and runs nothing.

## Start

```sh
bunx @vzn/vx init
```

`init` installs vx and writes `.vx/workspace.ts`, which marks your
workspace root. In a Turborepo or Nx workspace it converts that config too.

You need [Bun](https://bun.com) 1.4.5 or later for `bunx`. vx itself is a
prebuilt binary for Linux (glibc, not Alpine's musl) and macOS.

## A task is one command

Each project lists its tasks in a `vx.config.ts`:
