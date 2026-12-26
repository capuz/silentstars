---
repo: "klassic/klassic"
name: "klassic"
description: "Klassic is A Programming Language which enables Object-Functional Programming"
readmeQualityOk: true
url: "https://github.com/klassic/klassic"
language: "Rust"
languages: ["Rust", "C"]
languagePcts: [73, 23]
stars: 87
forks: 6
openIssues: 8
closedIssues: 102
watchers: 8
contributors: 4
recentReleases: 0
createdAt: "2015-06-17T13:14:55Z"
lastCommitAt: "2026-12-26T11:57:09Z"
lastReleaseAt: "2026-07-26T21:20:05Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 98
undervaluedScore: 47
maintainers: ["kmizu"]
openGraphImageUrl: "https://opengraph.githubassets.com/7648d252759f2a1affed3e969f1f1044ce382443affa6e1e22370ae35c14056e/klassic/klassic"
---

# Klassic

A statically typed object-functional language whose compiler writes
native executables byte by byte — ELF on Linux, ad-hoc-signed Mach-O
on Apple Silicon, PE64 on Windows — with no `cc`, `as`, `ld`,
`codesign`, or `link.exe` anywhere in the loop.

```bash
$ cat fib.kl
def fib(n: Int): Int = if (n < 2) n else fib(n - 1) + fib(n - 2)
println(fib(25))

$ klassic build fib.kl -o fib && ./fib
75025

$ klassic --target x86_64-pc-windows-msvc build fib.kl -o fib.exe
$ file fib fib.exe
fib:     ELF 64-bit LSB executable, x86-64, statically linked
fib.exe: PE32+ executable (console) x86-64, for MS Windows
```

Hindley–Milner inference, algebraic data types with exhaustive
`match`, row-polymorphic records, type classes, a standard library
written in Klassic itself, a generational, concurrent, moving garbage
collector inside every native binary, managed threads, and a typed REPL.
Every program, from a one-liner to a script, runs as native code that
Klassic writes itself.
