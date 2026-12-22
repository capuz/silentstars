---
repo: "slackydev/Express"
name: "Express"
description: "Fast modern scripting engine for Free Pascal"
readmeQualityOk: true
url: "https://github.com/slackydev/Express"
language: "Pascal"
languages: ["Pascal"]
languagePcts: [99]
topics: ["engine", "free-pascal", "interpreter", "jit", "language", "pascal"]
stars: 14
forks: 3
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2025-07-04T19:26:49Z"
lastCommitAt: "2026-12-22T12:56:14Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 64
maintainers: ["claude", "slackydev"]
openGraphImageUrl: "https://opengraph.githubassets.com/64e2344ed562dfbd7945bab2ce96a2fd95228e8700de295b3e310f2beedb25e4/slackydev/Express"
---

# Express

Express is an fresh new scripting language designed as a companion for Free Pascal. 
It takes a lot of syntactic inspiration from Pascal but drops a lot of the verbosity. 
It's indentation-based, statically typed, and aims to be fast enough for real workloads.

Still a work in progress. Things are moving quickly.

---

## Syntax

Express uses indentation to define blocks, similar to Python. 
No `begin`/`end` required, no semicolons. If you know Pascal the structure will feel familiar, just cleaner.

```pascal
func Greet(name: String)
  var msg := 'Hello, ' + name
  print msg
```

As a bonus an experimental Pascal parser exist, capable of parsing a subset of object-pascal.

---

## Performance

The interpreter is reasonably fast on its own, and there are two JIT tiers available via annotations. 
The first tier copies native machine code to avoid dispatch overhead for x86 and x86-64

The second is an experimental x86-64 JIT that can produce faster native machinecode.

In practice, tight numeric loops with JIT enables run up to several times faster than many alternative scripting engines.
