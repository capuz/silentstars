---
repo: "tangebricks/tangebricks"
name: "tangebricks"
description: "Composable, workspace-isolated backend bricks for apps on your own Cloudflare account (pre-1.0, Apache-2.0)"
readmeQualityOk: true
url: "https://github.com/tangebricks/tangebricks"
homepage: "https://tangebricks.com"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
stars: 6
forks: 5
openIssues: 11
closedIssues: 22
watchers: 0
contributors: 4
recentReleases: 2
createdAt: "2026-11-24T09:07:43Z"
lastCommitAt: "2026-12-29T17:05:07Z"
lastReleaseAt: "2026-12-15T05:57:21Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 92
undervaluedScore: 72
maintainers: ["Adithyan-b-raj"]
openGraphImageUrl: "https://opengraph.githubassets.com/0627a13caa26f8e0fe8580373f4216a9e43b83167e31f7ec4b9b43d3f767c280/tangebricks/tangebricks"
discussionCount: 1
---

Pre-1.0 beta. Not production-ready yet, and payments run in test mode only. See <a href="#status-honestly">Status, honestly</a>.

> **Tell your agent:** "Read https://tangebricks.com/start.txt and build me a SaaS backend with Tangebricks."
> ([start.txt](https://github.com/tangebricks/tangebricks/blob/HEAD/docs/start.txt) is one page of steps and rules an AI coding agent follows, from nothing to a deployed app.)

## Why tangebricks

**Bricks, not boilerplate.** Sign-in, workspaces, a credit wallet, webhooks and an audit trail are each a brick with its
own routes, D1 migrations and tests. A cross-tenant attack suite checks that one workspace cannot reach another's rows.
You pick bricks, and the assembler turns them into a Cloudflare Worker project. The same blueprint always gives the same
files.

**Your account, your code.** The app deploys with `wrangler` to your Cloudflare account and bills there. There is no
tangebricks server in the middle. The generated project is plain TypeScript (a Hono app) that you can read, change, or
eject and keep.
