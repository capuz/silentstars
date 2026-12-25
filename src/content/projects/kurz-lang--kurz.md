---
repo: "kurz-lang/kurz"
name: "kurz"
description: "A small, readable programming language that compiles to fast native code"
readmeQualityOk: true
url: "https://github.com/kurz-lang/kurz"
homepage: "https://kurz-lang.github.io/kurz/"
language: "LLVM"
languages: ["LLVM"]
languagePcts: [88]
topics: ["compiler", "kurz", "llvm", "programming-language"]
stars: 11
forks: 1
openIssues: 5
closedIssues: 9
watchers: 0
contributors: 3
recentReleases: 1
createdAt: "2026-12-20T09:48:01Z"
lastCommitAt: "2026-12-25T10:57:43Z"
lastReleaseAt: "2026-12-24T16:19:32Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 93
undervaluedScore: 51
maintainers: ["theabdullahsaleem", "ShayanAzfar"]
openGraphImageUrl: "https://opengraph.githubassets.com/48ca3d0585fe269189fe4431238304a847cd6c2a566f2f2139a108d854c4e643/kurz-lang/kurz"
---

# Kurz

Kurz is a small, readable programming language that is a little shorter than Python and runs as fast native code.

```
model Item:
    name: text
    price: float
    count: int = 1
    total() = price * count

items := [Item("tea", 2.5, 4), Item("cake", 6)]
for item in items: print("{item.name}: {item.total():.2f}")
print("Sum: {items.sum(.total()):.2f}")
```

```
tea: 10.00
cake: 6.00
Sum: 16.00
```

**[Read the documentation](https://kurz-lang.github.io/kurz/)**
