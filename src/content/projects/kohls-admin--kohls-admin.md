---
repo: "kohls-admin/kohls-admin"
name: "kohls-admin"
description: "Comprehensive experience management for Roblox Luau."
readmeQualityOk: true
url: "https://github.com/kohls-admin/kohls-admin"
homepage: "https://admin.kohl.gg"
language: "Luau"
languages: ["Luau"]
languagePcts: [98]
topics: ["roblox", "commands", "administration", "moderation", "luau", "experience", "management"]
stars: 57
forks: 55
openIssues: 107
closedIssues: 342
watchers: 0
contributors: 24
recentReleases: 8
createdAt: "2024-07-04T16:28:47Z"
lastCommitAt: "2026-12-06T12:20:41Z"
lastReleaseAt: "2026-12-05T03:21:02Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "funded", "release_machine", "fork_magnet"]
healthScore: 93
undervaluedScore: 68
maintainers: ["kohltastrophe", "github-actions[bot]", "MarkCrillio"]
openGraphImageUrl: "https://opengraph.githubassets.com/3db63a6da64251d5c43f66e3c641eed1683f2b90339ef74a31b293ae2f0bfe4b/kohls-admin/kohls-admin"
fundingLinks: ["GITHUB:https://github.com/kohltastrophe", "KO_FI:https://ko-fi.com/kohltastrophe"]
discussionCount: 19
---

# Embrace creativity, not chaos.

_Kohl's Admin is an administration, moderation, and command suite for Roblox built on [Flux](https://flux.kohl.gg) and [Z](https://github.com/kohltastrophe/Z). Taken by 30M+ creators since 2010 and running across 100K+ active games today._

---

```luau
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local _K = require(ReplicatedStorage.Packages.KohlsAdmin)

_K.initialize({
	prefix = { ";", ":" },
	userRoles = {
		admin = { 12345678 },
	},
})
```

Drop the loader into `ServerScriptService` or require the package from code to register 200+ commands, role checks, and the in-game dashboard. Commands run from chat or the command bar with live argument suggestions, type validation, and target guards verified on the server.

---

## Batteries Included

Kohl's Admin includes the tools you need to run and moderate a Roblox experience:
