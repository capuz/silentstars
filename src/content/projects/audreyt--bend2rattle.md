---
repo: "audreyt/bend2rattle"
name: "bend2rattle"
description: "Write a law for your code. Get a proof down to the x86-64 bytes, or often the input that breaks it."
readmeQualityOk: true
url: "https://github.com/audreyt/bend2rattle"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [80]
stars: 12
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 7
createdAt: "2026-12-20T05:08:08Z"
lastCommitAt: "2027-01-01T11:31:38Z"
lastReleaseAt: "2026-12-30T17:35:08Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 48
maintainers: ["audreyt"]
openGraphImageUrl: "https://opengraph.githubassets.com/15052f6406ef4306b593a996c2fa955bf2569ae2328b26a90102d66962c5f94b/audreyt/bend2rattle"
---

# bend2rattle (`b2r`)

Some decisions in a program must be right every time: whose vote counts,
which tool call an agent may make, how much work one paste may cause. Write
such a decision in [Bend 2](https://github.com/bendlang/bend), a language that
also checks proofs, together with the laws that it must obey.

`b2r` translates both, checks that the translation still says the same, and
has the laws proved for every input. It also writes the decision as a file
that your program can load: Python, WebAssembly, WebGPU or Rust. The rest of
your program stays in the language that it is in.

[Where it is used](#where-it-is-used) · [Which output to choose](#which-output-to-choose) · [Try it](#try-it) · [What each check tells you](#what-each-check-tells-you) · [Your own rule](#your-own-rule) · [Limits](#limits) · [Release notes](https://github.com/audreyt/bend2rattle/blob/HEAD/CHANGELOG.md)
