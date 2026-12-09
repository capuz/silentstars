---
repo: "kitproj/go2lean"
name: "go2lean"
description: "Translate Go to Lean 4 to make formally verifiable Go programs"
readmeQualityOk: true
url: "https://github.com/kitproj/go2lean"
language: "Lean"
languages: ["Lean", "Go"]
languagePcts: [71, 29]
topics: ["golang", "lean4"]
stars: 5
forks: 0
openIssues: 11
closedIssues: 22
watchers: 0
contributors: 2
recentReleases: 6
createdAt: "2026-12-07T00:59:51Z"
lastCommitAt: "2026-12-09T17:11:50Z"
lastReleaseAt: "2026-12-09T05:22:36Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 93
undervaluedScore: 49
maintainers: ["alexec"]
openGraphImageUrl: "https://opengraph.githubassets.com/c25f1bff2e5e04ccf2dc5519f6a5c2331819395cd1f262ca1c83986560592a5e/kitproj/go2lean"
---

# go2lean

`go2lean` translates Go source code into Lean 4, so that you can prove that a Go program is correct.

You write specifications as `//lean:` comments in the Go file. The file stays valid Go. Lean checks the proofs.

Status: M7, issues #12 and #22, release v0.5.0. The translator handles integers, booleans, structs, slices, arrays, `if`, `switch`, `for` and `range` loops, functions, methods, pointers with one owner (linked lists, trees), and `defer`; named types that are not structs (`type ID string`, `type Kind int`, `type IDs []string`) with their methods, `make` with a capacity, `nil` of more types, and `any` with type assertions and type switches on `any` and `error`; maps, strings (with `+`, slice expressions and `[]byte` conversions), `error` values (with `fmt.Errorf`), generics, interfaces of the package, calls to other packages of the program, `sort.Ints`, models of `sort.Strings` and the `slices`, `maps` and `cmp` functions that take no function value, function literals and function values, the `sort` and `slices` functions that take a function (also `sort.Sort` of a named slice type), the `strings` functions that take a function of a rune, models of common…
