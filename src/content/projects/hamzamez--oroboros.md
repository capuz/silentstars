---
repo: "hamzamez/Oroboros"
name: "Oroboros"
description: "Oroboros the programing language"
readmeQualityOk: true
url: "https://github.com/hamzamez/Oroboros"
homepage: "https://hamzamez.github.io/Oroboros/"
language: "Go"
languages: ["Go"]
languagePcts: [95]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-08-22T09:52:05Z"
lastCommitAt: "2027-01-01T11:00:14Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 51
maintainers: ["hamzamez"]
openGraphImageUrl: "https://opengraph.githubassets.com/c5644b97b320b4c323ac854be446a1f83f5e73765699a24a2ca8c0a0b034c34a/hamzamez/Oroboros"
discussionCount: 1
---

# Oroboros

Oroboros is a programming language whose programs become ordinary code for **Go, the browser,
Android and Windows**: Go source, a JavaScript module, Java source, or LLVM IR built into a Windows
executable. It has no runtime of its own. A program calls each platform's own libraries by their
own names, and what it cannot prove about itself (an index out of range, an integer that would
overflow, a claim about a value) is refused before it runs.

## A first program

```oro
use io

fn fib(n ∈ 0..1000) (0..) {
    loop a = 0, b = 1, i = 0 { i >= n -> a; else -> again(b, a + b, i + 1) }
}

export fn main() { io.print_line(decimal(fib(100))) }
```

```
354224848179261915075          on Go, JavaScript, the JVM, and 64- and 32-bit Windows
```

`n ∈ 0..1000` is a claim, proven at every call. `(0..)`, a result with no upper end, asks for the
answer exactly, so it is held in `math/big` on Go, a `BigInt` in JavaScript, a `BigInteger` on the
JVM, and on Windows, which has none, in numbers written in this language.
