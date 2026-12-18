---
repo: "leonlee/cc-pair"
name: "cc-pair"
description: "Claude Code and Codex review each other's work."
readmeQualityOk: true
url: "https://github.com/leonlee/cc-pair"
homepage: "https://www.npmjs.com/package/claude-codex-pair"
language: "JavaScript"
languages: ["JavaScript", "TypeScript"]
languagePcts: [51, 49]
topics: ["claude-code", "codex", "pair-programming"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-07T02:53:29Z"
lastCommitAt: "2026-12-18T05:39:37Z"
lastReleaseAt: "2026-10-30T06:20:27Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 60
maintainers: ["leonlee"]
openGraphImageUrl: "https://opengraph.githubassets.com/a72a4fd480239b0047440a58dc5ce725d52308545d68b2a3d6136287eb410d46/leonlee/cc-pair"
---

# cc-pair

English | [中文](https://github.com/leonlee/cc-pair/blob/HEAD/README.zh-CN.md)

Choose one agent to write a change and another to review it. You work with the author in a
single terminal. Claude Code and Codex can review each other, or you can use the same CLI for both
roles. The agents exchange messages through files in a shared directory.

## Your first review

On macOS or Linux, install Node.js 22 or later, sign in to both CLIs, and run these commands
in your repository from a regular terminal:

```sh
npm install -g claude-codex-pair
pair start codex
```

Check the worktree and roles, then press Enter at `Start? [Y/n]`. Pair sets up any missing
instructions and opens Codex. Give it a task, for example:

> Fix the page count when the last page is only partly full. Add a regression test, run the
> checks with `pair test`, and ask Claude to review the fix with the test evidence.
