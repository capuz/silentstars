---
repo: "replikativ/geschichte"
name: "geschichte"
description: "Queryable, Datahike-backed version control with Git compatibility"
readmeQualityOk: true
url: "https://github.com/replikativ/geschichte"
language: "Clojure"
languages: ["Clojure"]
languagePcts: [100]
stars: 43
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-07-18T11:46:17Z"
lastCommitAt: "2026-12-22T10:35:45Z"
lastReleaseAt: "2026-07-29T08:02:39Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 84
undervaluedScore: 26
maintainers: ["whilo"]
openGraphImageUrl: "https://opengraph.githubassets.com/b5f7a9808822c7a7189ff3256ae9287fcfaca21db8b4ac01247260ff976405f5/replikativ/geschichte"
---

# geschichte

**Git, as a queryable database.**

*Geschichte* is German for both **history** and **story** — which is what a
repository is. Say it **ges** (hard *g*, rhymes with *yes*); that is also the
name of the CLI.

geschichte is version control whose objects, refs, worktree, and history live in
[Datahike](https://github.com/replikativ/datahike) and
[Konserve](https://github.com/replikativ/konserve) — so you can commit, branch,
and merge with Git semantics, query the whole repository with Datalog, and
replicate it over the [replikativ](https://github.com/replikativ) stack. It reads
and writes real Git objects, packs, and the wire protocol without shelling out to
native Git, and the same repository can back a virtual filesystem, the `ges`
CLI, or [Muschel](https://github.com/replikativ/muschel)'s integrated `git`
command. Real Git that is also a queryable database is, to our knowledge, a
combination no other system provides — see [Prior art](https://github.com/replikativ/geschichte/blob/HEAD/doc/prior-art.md).

It is a new implementation in the lineage of the original *geschichte* project,
which became replikativ.
