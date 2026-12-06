---
repo: "kohltastrophe/ouro"
name: "ouro"
description: "Luau lexer, parser, compiler, and VM written in Luau."
readmeQualityOk: true
url: "https://github.com/kohltastrophe/ouro"
homepage: "https://ouro.kohl.gg"
language: "Luau"
languages: ["Luau"]
languagePcts: [93]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-11-27T15:29:59Z"
lastCommitAt: "2026-12-06T12:21:00Z"
lastReleaseAt: "2026-11-30T19:49:00Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 89
undervaluedScore: 24
maintainers: ["kohltastrophe"]
openGraphImageUrl: "https://opengraph.githubassets.com/88d9d915e93f5ca929cc01e1c36ab330b6bb724f787c9d02e7a33e2384ead173/kohltastrophe/ouro"
fundingLinks: ["GITHUB:https://github.com/kohltastrophe", "KO_FI:https://ko-fi.com/kohltastrophe"]
---

# Parse. Compile. Execute.

_Ouro is a self-hosted Luau 0.748 lexer, lossless parser, bytecode compiler, and sandboxed register VM written in pure `--!strict` Luau. It runs on Roblox and standalone Luau without FFI, `loadstring`, or native code-loading services._

---

Run untrusted Luau code safely in a few lines with [`Ouro.run`](https://ouro.kohl.gg/api/Ouro#run) or build a reusable policy with [`Ouro.sandbox`](https://ouro.kohl.gg/api/Ouro#sandbox). Both default to the `"balanced"` safety preset (isolated pure-Luau libraries, instruction/call/time budgets, string/table/pattern/memory limits, and clamped compiler directives) and return `pcall`-style `(ok, ...resultsOrErr)` tuples so guest errors never crash the host.
