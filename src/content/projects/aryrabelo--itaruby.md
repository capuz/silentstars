---
repo: "aryrabelo/itaruby"
name: "itaruby"
description: "Inference-first Ruby type checker: finds real bugs with zero annotations"
readmeQualityOk: true
url: "https://github.com/aryrabelo/itaruby"
homepage: "https://aryrabelo.com/en/itaruby/"
language: "Rust"
languages: ["Rust"]
languagePcts: [66]
topics: ["lsp", "ruby", "rust", "type-checker"]
stars: 17
forks: 1
openIssues: 3
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-09-18T14:37:45Z"
lastCommitAt: "2026-12-29T11:27:24Z"
lastReleaseAt: "2026-09-22T15:35:45Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 36
maintainers: ["aryrabelo"]
openGraphImageUrl: "https://opengraph.githubassets.com/617e2262c093053c73cab516752fced199f1c0efbfc84d4cb013408c85af2d7b/aryrabelo/itaruby"
---

# itaruby

*itá* means "stone" in Tupi — itaruby looks at the stone and says whether it
is a real ruby. It is a Ruby type checker written in Rust, inference-first
(in the style of [ty] and [Pyrefly], not Sorbet): no annotations required,
and fast enough to stream diagnostics as you type.

[ty]: https://github.com/astral-sh/ty
[Pyrefly]: https://github.com/facebook/pyrefly

Findings, benchmark and status: <https://aryrabelo.com/en/itaruby/>.

## What it is

ruby-lsp has no type system of its own — its diagnostics are syntax (via
prism) plus lint rules, and its `TypeInferrer` resolves literals/`self`/
constants and otherwise guesses from a capitalized variable name. Its own
roadmap names the gap it doesn't fill yet: "Allow the Ruby LSP to connect to
a typechecker add-on to improve accuracy," with no tracking issue and no
implementation. ruby-lsp already has a deference mechanism for this
(`GlobalState#detect_typechecker`); it just only recognizes `sorbet-static`
today.

itaruby is built to be that add-on: inference-first, zero annotations
required, real-time. It ships as:
