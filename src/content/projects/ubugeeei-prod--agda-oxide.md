---
repo: "ubugeeei-prod/agda-oxide"
name: "agda-oxide"
description: "Building Ag2O (agda-oxide), an Agda 2 toolchain in OxCaml with shared lossless syntax, incremental analysis, and a direct Cranelift backend. By @ubugeeei, @mizchi, @t3tra-dev"
readmeQualityOk: true
url: "https://github.com/ubugeeei-prod/agda-oxide"
homepage: "https://ag2o.dev/"
language: "OCaml"
languages: ["OCaml", "Agda"]
languagePcts: [66, 29]
topics: ["agda", "agx", "compiler", "cranelift", "dependent-types", "developer-tools", "formal-verification", "incremental-computation", "lossless-syntax-tree", "ocaml"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 6
recentReleases: 0
createdAt: "2026-12-09T03:50:43Z"
lastCommitAt: "2026-12-22T20:24:51Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 54
maintainers: ["ubugeeei"]
openGraphImageUrl: "https://opengraph.githubassets.com/24f679b26a4ca9544494721ed5cff3db90ae36ce794ff830e2ed73a851b8aa0c/ubugeeei-prod/agda-oxide"
discussionCount: 0
---

# agda-oxide (Ag2O)

Ag2O is an Agda type checker, formatter, linter and language server written in OxCaml.
The name pairs Agda 2 with Ag₂O, silver(I) oxide. Components come with
[Agda specifications and proofs](https://github.com/ubugeeei-prod/agda-oxide/blob/HEAD/agda-oxide/aot/lower.agda); end-to-end verification is still open.

It also runs checked programs. The [AOT compiler](https://github.com/ubugeeei-prod/agda-oxide/blob/HEAD/agda-oxide/aot/README.md) builds `Nat → Nat`
programs with [Cranelift](https://github.com/ubugeeei-prod/agda-oxide/blob/HEAD/lib/cranelift/README.md) (`ag2o build --nat -o app file.agda`),
[RuntimeJIT](https://github.com/ubugeeei-prod/agda-oxide/blob/HEAD/agda-oxide/jit/runtime/README.md) runs them (`ag2o run --nat 0,2,7 file.agda`),
and [EvalJIT](https://github.com/ubugeeei-prod/agda-oxide/blob/HEAD/agda-oxide/jit/eval/README.md) speeds up evaluation inside the type checker.
