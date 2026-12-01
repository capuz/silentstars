---
repo: "joelhooks/rat-stack"
name: "rat-stack"
description: "🐀 Agentic TypeScript reference: Effect 4, XState 6 + @xstate/effect, Alchemy infra, varlock config, and a fence that makes cheating uncomfortable"
readmeQualityOk: true
url: "https://github.com/joelhooks/rat-stack"
homepage: "https://ratstack.sh"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [97]
topics: ["agents", "alchemy", "cli", "effect", "pnpm", "turborepo", "typescript", "xstate"]
stars: 253
forks: 10
openIssues: 5
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-08-20T01:59:59Z"
lastCommitAt: "2026-12-01T09:02:38Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 21
maintainers: ["shitratgit[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/548b64859134aa8b7aa01f91b8e0efaa9658f633f715e176201ade9fd1813818/joelhooks/rat-stack"
---

# rat-stack 🐀

_An Effect stack so pure (aspirational) Kit Langton will blush._

Build an Effect app and its cloud as one typed program. Joel's goal is the best Effect + Alchemy application we can build; `VISION.md` explains why. `AGENTS.md` sets exact pins, checks, and hooks. The public tree lets you steal ideas. It carries no product support promise.

The **pnpm + Turborepo workspace** includes a working Effect v4 CLI, tests, formatting, and type-aware linting. Vendored source mirrors cover Effect, effect-solutions, XState, and Alchemy.

Define a **Contract** with Effect input, output, and failure schemas plus annotations. Bind a server-side handler, then project the capability onto every agent surface. The same `inspectFile` capability is the `stats` command, `POST /inspectFile` with an OpenAPI document, and an MCP tool over stdio.

## Use it as a reference

rat-stack works best as a reference: read it, run it, and take the patterns you need into your own project. Copying the whole thing is the exception. A copy inherits every pin, fence, and cartridge, and you own each upgrade after that.

Clone it, then install and verify it:
