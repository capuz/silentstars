---
repo: "kohltastrophe/ouro"
name: "ouro"
description: "Luau lexer, parser, compiler, and VM written in Luau."
readmeQualityOk: true
url: "https://github.com/kohltastrophe/ouro"
homepage: "https://ouro.kohl.gg"
language: "Luau"
languages: ["Luau"]
languagePcts: [92]
stars: 8
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 5
createdAt: "2026-11-27T15:29:59Z"
lastCommitAt: "2026-12-17T22:52:29Z"
lastReleaseAt: "2026-12-09T13:57:08Z"
status: "thriving"
tags: ["solo_builder", "funded", "release_machine"]
healthScore: 75
undervaluedScore: 43
maintainers: ["kohltastrophe", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1474601575/a3c4b1c5-0e4a-40f9-b757-0251615f362e"
fundingLinks: ["GITHUB:https://github.com/kohltastrophe", "KO_FI:https://ko-fi.com/kohltastrophe"]
---

# Parse. Compile. Execute.

_Ouro is a self-hosted Luau 0.750 lexer, lossless parser, bytecode compiler, and sandboxed register VM written in pure `--!strict` Luau. It runs on Roblox and standalone Luau without FFI, `loadstring`, or native code-loading services._

---

Run untrusted Luau code safely in a few lines with [`Ouro.run`](https://ouro.kohl.gg/api/Ouro#run), or build a reusable policy handle with [`Ouro.sandbox`](https://ouro.kohl.gg/api/Ouro#sandbox-1). Both default to the `"balanced"` safety preset (isolated pure-Luau libraries, instruction/call/time budgets, string/table/pattern/memory limits, and ignored compiler directives). `Ouro.run` and `sandbox:run` / `sandbox:eval` return `pcall`-style `(ok, ...resultsOrErr)` tuples so guest errors never crash the host.
