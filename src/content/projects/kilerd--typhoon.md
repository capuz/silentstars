---
repo: "Kilerd/typhoon"
name: "typhoon"
description: "a tentative project to create typed static PL whose syntax would be like Python and Rust."
readmeQualityOk: true
url: "https://github.com/Kilerd/typhoon"
language: "Rust"
languages: ["Rust"]
languagePcts: [89]
stars: 6
forks: 2
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 2
recentReleases: 3
createdAt: "2018-10-30T09:50:02Z"
lastCommitAt: "2026-12-29T15:43:54Z"
lastReleaseAt: "2026-12-29T05:10:51Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 99
undervaluedScore: 91
maintainers: ["Kilerd"]
openGraphImageUrl: "https://opengraph.githubassets.com/e17762bbd165dbb4e502eef58b1adc4826137da8e28a78395d2bb1c82542c05b/Kilerd/typhoon"
---

# Typhoon

**Pythonic readability with brace blocks, Go/Nim's semantics, a self-hosted compiler, one self-contained binary out.**
Typhoon pairs uniform `{ ... }` blocks, `;`-terminated statements, and
expression-oriented blocks (`fn`, `if`, `match`) with the parts of Python that
make code pleasant to read — unparenthesized control-flow headers,
`for x in ...`, comprehensions, f-strings, local type inference — and
puts entirely static semantics underneath them. Every type is fixed at compile
time, function signatures are explicit, local variables are inferred, and there
is no `Any`, no `eval`, no monkey-patching and no runtime type dispatch.
`typhoon build main.ty` produces a single native executable with the runtime
and garbage collector linked in: no interpreter, no virtual machine, no
`site-packages`. The performance target is not "faster than Python" — it is
parity with Go on single-threaded benchmarks. Typhoon deliberately borrows
Python's ergonomics without its dynamic semantics or ecosystem; see
[`docs/DESIGN.md`](https://github.com/Kilerd/typhoon/blob/HEAD/docs/DESIGN.md) for the full design.
