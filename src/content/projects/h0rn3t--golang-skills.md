---
repo: "h0rn3t/golang-skills"
name: "golang-skills"
description: "AI Agent Skills for idiomatic, production-ready Go code, distilled from Google, Uber, Community"
readmeQualityOk: true
url: "https://github.com/h0rn3t/golang-skills"
language: "Go"
languages: ["Go"]
languagePcts: [88]
stars: 11
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-08-29T16:52:05Z"
lastCommitAt: "2026-12-28T14:30:12Z"
lastReleaseAt: "2026-09-10T12:07:29Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 44
maintainers: ["h0rn3t"]
openGraphImageUrl: "https://opengraph.githubassets.com/ffadd4bd8fa68097c2799a6fb9aaac94e56f8c7ac8e1a0ccbef396a3235c030a/h0rn3t/golang-skills"
---

Claude Code · Codex · Cursor · GitHub Copilot · Antigravity CLI · OpenCode

  &nbsp; | &nbsp;

## Quick start

**1. Install the skills** from your project root. Choose the agent you use.
Your toolchain and the `go` directive in `go.mod` both need [Go 1.27 or later](https://github.com/h0rn3t/golang-skills/blob/HEAD/skills/go-style-core/references/COMPATIBILITY.md).

```bash
npx skills add h0rn3t/golang-skills --skill '*'
```

**2. Start a new session** in your Go project. Try a read-only review of your local changes.

> Use `go-code-review` to review my diff against `main`. For each bug, show the
> file, line and input that triggers it. Leave the files unchanged.

**3. Choose what to fix.** If the review found a handler that fails on an empty request, try this follow-up.

> Fix only the empty request bug. Add a regression test and run the package tests.

## Installation

The quick start installs **skills only**. Choose a plugin below if you want
automatic checks or editor rules. Each native plugin includes the skills.
