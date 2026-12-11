---
repo: "Xh4H/Discord.jl"
name: "Discord.jl"
description: "The Julia Discord API Wrapper"
readmeQualityOk: true
url: "https://github.com/Xh4H/Discord.jl"
language: "Julia"
languages: ["Julia"]
languagePcts: [100]
topics: ["julia", "discord", "api", "wrapper", "api-wrapper", "library", "discord-jl"]
stars: 158
forks: 21
openIssues: 0
closedIssues: 23
watchers: 2
contributors: 16
recentReleases: 0
createdAt: "2018-10-05T09:21:12Z"
lastCommitAt: "2026-12-11T19:53:58Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 100
undervaluedScore: 31
maintainers: ["Xh4H"]
openGraphImageUrl: "https://opengraph.githubassets.com/bd8feb65983d0fd9bf2ffe5edfef420a63607a0dab5184e94acd27da2360af62/Xh4H/Discord.jl"
---

| **Documentation** | **Build Status** | **Information** |
|:-:|:-:|:-:|
| [](https://xh4h.github.io/Discord.jl/dev) | [](https://github.com/Xh4H/Discord.jl/actions/workflows/CI.yml) | [](https://discord.gg/ng9TjYd) [](https://github.com/Xh4H/Discord.jl/blob/master/LICENSE) |

Discord.jl is the solution for creating [Discord](https://discord.com) bots with the [Julia programming language](https://julialang.org).

* Up to date: Discord API v10, with slash commands, buttons, select menus, modals, threads, polls, file uploads and every gateway event.
* Strong, expressive type system: No fast-and-loose JSON objects here.
* Non-blocking: API calls return immediately and can be awaited when necessary.
* Simple: Multiple dispatch allows for a [small, elegant core API](https://xh4h.github.io/Discord.jl/dev/rest/#CRUD-API).
* Fast: Julia is [fast like C but still easy like Python](https://julialang.org/blog/2012/02/why-we-created-julia).
* Robust: Resistant to bad event handlers and/or requests, and to rate limits. Errors are introspectible for debugging.
* Lightweight: Cache what is important but shed dead weight with [TTL](https://en.wikipedia.org/wiki/Time_to_live).
