---
repo: "nozomi-lang/nozomi"
name: "nozomi"
description: "A companion language to Rust, as Kotlin is to Java. Rust's ownership and crates, with no lifetimes to write."
readmeQualityOk: true
url: "https://github.com/nozomi-lang/nozomi"
homepage: "https://nozomi-lang.org"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["borrow-checker", "compiler", "language-server", "nozomi", "ownership", "programming-language", "rust", "type-inference", "functional-programming", "interpreter"]
stars: 9
forks: 0
openIssues: 75
closedIssues: 38
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-25T23:20:30Z"
lastCommitAt: "2026-12-26T20:38:26Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "under_pressure"]
healthScore: 87
undervaluedScore: 44
maintainers: ["cacheleon"]
openGraphImageUrl: "https://opengraph.githubassets.com/92404342ab9a3144427389971e99456d948f2617407910902a400110ac4f7282/nozomi-lang/nozomi"
---

Nozomi keeps what is good about Rust: its ownership, its crates and `rustc`. You call a crate
without writing bindings, and there is no garbage collector.

What changes is how it is checked. Rust looks at each function alone, so you often have to
write down how long a borrow lives. Nozomi reads the whole program and works that out by itself.
`nozomi run` starts your program at once, in an interpreter. `nozomi build` turns it into
ordinary Rust, and `rustc` checks the borrows once more.

**What it costs:** the compiler needs the whole program, so libraries come as source code. And
a change in the body of a function can break its callers, even if its type stays the same.

## A method borrows only what it touches

```fsharp
struct Board
  trains: Vector<String>
  log: Vector<String>

impl Board
  let note &mut self (text: String) =
    self.log.push text

  let announce &mut self =
    for train in self.trains
      self.note "#{train} is here"
```
