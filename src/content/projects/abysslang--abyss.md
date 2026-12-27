---
repo: "abysslang/abyss"
name: "abyss"
description: "A programming language."
readmeQualityOk: true
url: "https://github.com/abysslang/abyss"
language: "Shell"
languages: ["Shell", "Python"]
languagePcts: [55, 42]
topics: ["abyss", "compiler", "language"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2025-11-29T17:03:12Z"
lastCommitAt: "2026-12-27T14:51:33Z"
lastReleaseAt: "2026-10-16T13:42:49Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 79
maintainers: ["jhosein58"]
openGraphImageUrl: "https://opengraph.githubassets.com/9dc3221929b17ac59c4575937a6f1ad1980a30c8acb63488ba638314f83d5357/abysslang/abyss"
discussionCount: 0
---

**Built for the deep. Weightless on the surface.**

Abyss is a self-hosted systems language with zero runtime by default, opt-in garbage collection, and native x86-64, C99, and WebAssembly output.

---

## Two Sides of Abyss

Neither example uses a single `@import`.

### High-level, zero manual cleanup

Opt into the mark-sweep collector implemented entirely in `std`—the compiler itself knows nothing about it. Cyclic graphs are collected automatically with no `free` or `destroy` calls:

```zig
gc := cmpt GC.new()

Person :: struct {
    name   Str
    friend &Person
}

meet :: fn() {
    alice := gc.create(Person)
    bob   := gc.create(Person)

    alice.name   = "Alice"
    bob.name     = "Bob"
    alice.friend = bob
    bob.friend   = alice
}

main :: fn() {
    for _ in 100000 {
        meet()
    }
    print("done — collected automatically")
}
```

### Bare-metal, zero runtime

Drop straight down to raw syscalls and executable memory. This x86-64 Linux JIT compiles `"*++*-"` directly into machine code and prints `43`:
