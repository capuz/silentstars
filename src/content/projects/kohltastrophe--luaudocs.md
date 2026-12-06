---
repo: "kohltastrophe/luaudocs"
name: "luaudocs"
description: "Documentation generator for Luau."
readmeQualityOk: true
url: "https://github.com/kohltastrophe/luaudocs"
homepage: "https://luaudocs.kohl.gg/"
language: "TypeScript"
languages: ["TypeScript", "Luau"]
languagePcts: [57, 42]
topics: ["documentation-generator", "luau", "moonwave", "roblox", "vitepress"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 4
createdAt: "2026-08-10T11:55:10Z"
lastCommitAt: "2026-12-06T12:20:41Z"
lastReleaseAt: "2026-11-30T07:15:25Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 94
undervaluedScore: 59
maintainers: ["kohltastrophe", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/e41c78be9487a11e3a9c84687ed6bb75236cbc537748737025d541a901348f7e/kohltastrophe/luaudocs"
fundingLinks: ["GITHUB:https://github.com/kohltastrophe", "KO_FI:https://ko-fi.com/kohltastrophe"]
---

# No tags. Real types. One command.

_LuauDocs generates [VitePress](https://vitepress.dev) documentation sites from your Luau source code. It evaluates what your modules return, reads your type annotations and doc comments directly, and links every type to its definition._

---

```luau
local State = require("@self/State")
local Util = require("@self/Util")

--[[ A tiny reactive state library. ]]
local Flux = {}

Flux.State = State
Flux.Util = Util

--[[ Reports whether `value` is a state. ]]
Flux.isState = State.isState

--[[
Creates a state holding `initial`.

Call the state to read it, and see [State:Connect] for reacting to changes.
]]
function Flux.state<T>(initial: T?): State.State<T>
	return State.new(initial)
end

return Flux
```

LuauDocs parses your module and symbolically evaluates its top-level `return` statement. Everything reachable from that return value becomes your public API reference, while local helpers and `_`-prefixed members stay private automatically.

---
