---
repo: "anyproto/anybao"
name: "anybao"
description: "Wasmtime/CPython deterministic runtime for bao agent"
readmeQualityOk: true
url: "https://github.com/anyproto/anybao"
language: "Python"
languages: ["Python", "Rust"]
languagePcts: [76, 24]
stars: 10
forks: 3
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 8
recentReleases: 1
createdAt: "2026-07-20T11:16:43Z"
lastCommitAt: "2026-12-29T17:05:12Z"
lastReleaseAt: "2026-10-15T14:53:47Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 49
maintainers: ["zarkone", "sashagood", "apronkin"]
openGraphImageUrl: "https://opengraph.githubassets.com/077bf175bebc113484935c04af89d1c9a83ca91b664de8e01f99db2d6197bcb3/anyproto/anybao"
---

# Anybao

**Anybao is a malleable agent harness that can rewrite its own programs while it
runs.** Like Emacs, Bao lets you change how it works while you’re using it. With
Bao, you can describe the change you want and ask the agent to write it.

Ask Bao to collect your open GitHub issues every Monday. Later, tell it to group
them by project and flag the ones that need a reply. Bao can update the same
program, save it in your space, and use it on the next run.

That makes your context programmable. The program can fetch, filter, and group
your data before the model sees it. The same rules run each week, and only the
details that need the model’s attention enter its context. That makes recurring
work more predictable and can reduce token use.

Bao uses [`any`](https://github.com/anyproto/any) as its local-first database.
Your space is the workspace you share with Bao. Conversations, memory,
configuration, triggers, and the agent’s own code are objects in an end-to-end
encrypted space that syncs across your devices. The agent process holds no
durable state of its own. You can stop it on one device and pick up the same
conversation, code, and schedule on another.
