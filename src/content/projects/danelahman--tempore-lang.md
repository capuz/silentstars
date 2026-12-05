---
repo: "danelahman/tempore-lang"
name: "tempore-lang"
description: "Prototype language for graded effects and graded modal types based temporal resource specification and verification"
readmeQualityOk: true
url: "https://github.com/danelahman/tempore-lang"
homepage: "https://tempore-lang.ee"
language: "OCaml"
languages: ["OCaml"]
languagePcts: [75]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2025-09-04T09:26:49Z"
lastCommitAt: "2026-12-05T12:21:38Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 77
maintainers: ["danelahman"]
openGraphImageUrl: "https://opengraph.githubassets.com/7a284db45b53d00e538d8c36ab3743b6ad374c397a021fd2270d7a0dfcc9b918/danelahman/tempore-lang"
---

# <picture><source media="(prefers-color-scheme: dark)" srcset="web/logo/tempore-logo-dark.svg"><img src="https://raw.githubusercontent.com/danelahman/tempore-lang/HEAD/web/logo/tempore-logo.svg" alt="" width="40" height="40" align="top"></picture> Tempore Language

Tempore (as in *in tempore*, Latin for "in good time") is a prototype
programming language that combines graded modal types with graded effects to
specify and statically verify temporal properties of resources that programs
manipulate, such as that a resource is used only *when* its type-based
specification deems it safe. These properties are checked automatically by
a typechecker based on Hindley–Milner style type and grade inference.

Tempore grew out of Temporal Millet, which was implemented in [Joosep
Tavits](https://github.com/joosepgit)'s Master's thesis at the University of
Tartu ([code](https://github.com/joosepgit/temporal-millet),
[thesis](https://thesis.cs.ut.ee/1c038012-af0d-444a-95dc-7ffc8b3a1f20)).

Most notably, Tempore adds to Temporal Millet the following:
