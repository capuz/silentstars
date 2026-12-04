---
repo: "odvcencio/gosx"
name: "gosx"
description: "A Go-native web and desktop platform with server components, typed actions, WASM islands, realtime hubs, and no JavaScript toolchain."
readmeQualityOk: true
url: "https://github.com/odvcencio/gosx"
homepage: "https://m31labs.dev/gosx"
language: "Go"
languages: ["Go"]
languagePcts: [62]
topics: ["desktop", "go", "realtime", "server-side-rendering", "wasm", "web-framework", "webgpu"]
stars: 17
forks: 3
openIssues: 12
closedIssues: 48
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-03-24T23:06:45Z"
lastCommitAt: "2026-12-04T04:35:45Z"
lastReleaseAt: "2026-04-15T03:41:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 56
maintainers: ["odvcencio"]
openGraphImageUrl: "https://opengraph.githubassets.com/f89728fecb5fff43b137ab6ac1a9b66456c087cfa279a01d1842bda7587815df/odvcencio/gosx"
---

# GoSX

A Go-native web platform. Declare `.gsx` components with the strict, typed `component Name(props: Type)` form. GoSX compiles through a real compiler pipeline. It renders on the server by default and hydrates interactive islands with WebAssembly. It needs no app-side JavaScript toolchain and no CGo, and it keeps a small dependency budget.

Current release: **v0.62.0**. Pre-1.0; breaking changes are documented in [CHANGELOG.md](https://github.com/odvcencio/gosx/blob/HEAD/CHANGELOG.md).

Desktop hosts can discover late native-engine registrations with
`window.gosxDesktop.refreshMethods()`, force selected components onto the WASM
worker with `enginehost.Options.DisableNative`, and opt into Windows window-state
persistence with `desktop.Options.WindowState`.

## Agent Skills

Agents helping someone use GoSX should start with the canonical M31 Labs skill: [using-gosx](https://github.com/odvcencio/m31labs-skills/blob/main/skills/using-gosx/SKILL.md).

For native mobile, editor, admin, and CMS periphery, read: [using-gosx-ecosystem](https://github.com/odvcencio/m31labs-skills/blob/main/skills/using-gosx-ecosystem/SKILL.md).
