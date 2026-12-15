---
repo: "cargopete/tato"
name: "tato"
description: "tato: the language agents write and read. A typed language where the compiler is the reviewer, inspired by @poteto's ideas."
readmeQualityOk: true
url: "https://github.com/cargopete/tato"
homepage: "https://tato-lang.vercel.app"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 7
forks: 0
openIssues: 67
closedIssues: 4
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-11T10:06:18Z"
lastCommitAt: "2026-12-15T10:05:16Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "under_pressure"]
healthScore: 74
undervaluedScore: 15
maintainers: ["cargopete"]
openGraphImageUrl: "https://opengraph.githubassets.com/b82ff561e0550ec0e885ed9cf42eb90fc8a7eb0e9e96b577a70ff4186e77496e/cargopete/tato"
---

# tato

**The language agents write and read.**

tato is a typed language for agents, and its agents are **tots**. The compiler is the reviewer: before
anything runs it works out which effects a function can reach and which states a tot can end up in, and
holds the code to what its signatures and machines say. Every mistake gets a stable code, and `tato fix`
applies the repairs that need no review. A human reads the *shape* of a program (types, effects,
contracts, machines, rules) with `tato view` instead of reading bodies.

```tato
/// Route a ticket to a lane. This tot may call a model and read orders, and nothing else.
tot triage(t: Ticket) -> Lane uses {model, orders} {
  think "Which lane does this ticket belong in? {t.body}"
}
```

That is where it is going. `tot`, `think` and user-declared effects are on the [roadmap](https://github.com/cargopete/tato/blob/HEAD/docs/roadmap.md)
and do not parse yet. What runs today is the core underneath them: a static checker and a tree-walking
interpreter, in one Rust crate (deps: `serde`, `serde_json`).
