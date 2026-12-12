---
repo: "murolang/muro"
name: "muro"
description: "An explicit affine dependent type theory"
readmeQualityOk: true
url: "https://github.com/murolang/muro"
homepage: "https://muro-lang.dev"
language: "Elixir"
languages: ["Elixir", "Agda"]
languagePcts: [66, 33]
stars: 6
forks: 2
openIssues: 12
closedIssues: 137
watchers: 0
contributors: 5
recentReleases: 10
createdAt: "2026-09-18T18:19:06Z"
lastCommitAt: "2026-12-12T21:26:56Z"
lastReleaseAt: "2026-11-10T17:36:58Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 71
maintainers: ["doctorcorral"]
openGraphImageUrl: "https://opengraph.githubassets.com/015e79a852c9ba46268b877952341f7e69b217dc294599e376d5a45018530010/murolang/muro"
---

muro checks your spec when you compile, then ships only the code that runs: no proof overhead in the binary. Targets include Elixir (BEAM), C, Rust, Zig, Go, JavaScript, Haskell, V, and WGSL.

Nothing is inferred. An agent writes every type and every proof step. The checker accepts the file or names each definition that fails, so you can trust the check without trusting the agent.

[60-second tour](#60-second-tour) · [Install](#install) · [Docs](https://muro-lang.dev/docs) · [For agents](https://muro-lang.dev/docs/for-agents)

Muro is a programming language for programs that come with proofs. A .muro file holds three kinds of definition: spec (what something means), evidence (a proof about a program) and run (the program). `muro check` accepts the file or names each definition that fails; nothing is inferred. Proofs are checked at compile time and gone at run time: only run definitions are compiled, to Elixir, C, Rust, Zig, Go or JavaScript, among other targets. Muro also checks protocols between processes (sessions, choreographies, and temporal properties such as leads_to). It is designed for AI agents to write and for people to review.
