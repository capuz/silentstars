---
repo: "Ugbot/boggart"
name: "boggart"
description: "A tiny coding agent with a C core and an embedded Lua runtime it can rewrite at runtime"
readmeQualityOk: true
url: "https://github.com/Ugbot/boggart"
language: "Lua"
languages: ["Lua"]
languagePcts: [78]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-08-10T22:18:06Z"
lastCommitAt: "2026-12-22T08:47:04Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 47
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/9a61321ba7b359d19998f95201b397f0b5fd7bd37b20bcc0ce760defa15d2fae/Ugbot/boggart"
---

# boggart

A tiny coding agent with a C core and an **embedded Lua runtime that the agent
can rewrite at runtime**. The C side is deliberately dumb — a Lua VM, an HTTP
transport, a line editor, and the baked-in default scripts. Everything
interesting (the agent loop, the tools, the memory, the system prompt) is Lua,
and the model is encouraged to edit that Lua and hot-reload it. It ships as a
single embedded executable.

Remote and team support is coming. Local Boggart will remain usable on its own.

It feels like `pi` (four core tools, tight context, no product opinion) but,
unlike most harnesses, it can grow its own capabilities: give it a task and it
can write itself a new tool — and, in the desktop app, a new panel to draw the
result in.

It ships as **two front ends over one engine**: `boggart`, a terminal agent, and
`boggart-studio`, a desktop application. Not two products — the same core with a
different focus, the way an editor's CLI and its GUI are the same editor. That
is enforced rather than intended: `ninja core-parity` runs both binaries and
fails the build if the version, API surface, system prompt, limits, scopes,
paths or tools have drifted apart.
