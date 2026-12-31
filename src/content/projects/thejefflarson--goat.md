---
repo: "thejefflarson/goat"
name: "goat"
description: "A programming language for my daughter."
readmeQualityOk: true
url: "https://github.com/thejefflarson/goat"
language: "Rust"
languages: ["Rust", "Rocq Prover"]
languagePcts: [62, 26]
topics: ["llvm", "functional-programming", "programming-language"]
stars: 11
forks: 0
openIssues: 12
closedIssues: 548
watchers: 1
contributors: 3
recentReleases: 8
createdAt: "2016-06-11T02:51:36Z"
lastCommitAt: "2026-12-30T10:09:55Z"
lastReleaseAt: "2026-12-30T07:44:31Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "release_machine"]
healthScore: 99
undervaluedScore: 78
maintainers: ["thejefflarson", "dependabot[bot]", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/00b935edeafcffd46431f3332134f2f8fa23c091795f5695c7399b0a3d66a036/thejefflarson/goat"
---

# goat

A small, statically typed programming language that compiles to WebAssembly —
built to be simple enough for a kid to read, with a real type system underneath
so it can grow into something serious. The eventual goal is a turtle-graphics
language for making drawings.

```
# examples/fib.goat
fib = program(n) do
  if n < 2 then n
  else fib(n - 1) + fib(n - 2)
  done
done

fib(10)
```

```console
$ goat run examples/fib.goat
55
```

## The language today

- Numbers, booleans, strings, and the unit value.
- `name = value  rest` — bindings, which may be recursive.
- `program(a, b) do ... done` — first-class functions; `f(x, y)` calls them.
  `function` is an accepted synonym for `program`.
- `if c then a else b done` — conditionals.
- `{x: 1, y: 2}` — records, with field access `point.x`.
- `ball.moved()` calls a method; `tools::double(5)` borrows a plain function.
- Arithmetic `+ - * /` and comparisons `< <= > >=`, which order numbers, strings,
  bools, tags (in declaration order), lists and records; functions can't be
  compared (see `docs/adr/0036-structural-ordering.md`).
- `a and b`, `a or b`, `not a` — booleans; `and`/`or` skip the right side when the
  left decides.
