---
repo: "momota1029/yulang"
name: "yulang"
description: "Experimental language with Simple-Sub-style inference, algebraic effects, effect rows, roles, and Ruby/Perl/Raku-inspired syntax."
readmeQualityOk: true
url: "https://github.com/momota1029/yulang"
homepage: "https://yulang.momota.pw"
language: "Lean"
languages: ["Lean", "Rust"]
languagePcts: [67, 31]
stars: 7
forks: 1
openIssues: 2
closedIssues: 2
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-04-30T09:41:06Z"
lastCommitAt: "2026-12-15T22:50:09Z"
lastReleaseAt: "2026-07-24T10:16:54Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 57
maintainers: ["momota1029"]
openGraphImageUrl: "https://opengraph.githubassets.com/2f4f7db680290c6f03e9601b3d557f9f91c32dac9b85b8a4d3f197f7d733a224/momota1029/yulang"
---

# Yulang

A functional core with algebraic effects, shaped by lightweight scripting syntax.

**[Try it in your browser](https://yulang.momota.pw/)** · [Guide](https://yulang.momota.pw/guide/) · Japanese: [README.ja.md](https://github.com/momota1029/yulang/blob/HEAD/README.ja.md)

In Yulang, early return, loops, mutable variables, exceptions, and even
nondeterministic search are ordinary effects. Types are inferred, and a
function's type shows which effects it may raise.

```yulang
{
    my a = each 1..15
    my b = each a..15
    my c = each b..15
    guard: a * a + b * b == c * c
    (a, b, c)
}.list.say
```

```text
[(3, 4, 5), (5, 12, 13), (6, 8, 10), (9, 12, 15)]
```

`each` picks one value, `guard:` drops the branches where the condition fails,
and `.list` collects every result.

You can declare effects yourself. Here the handler calls the continuation `k`
twice, so one run of straight-line code explores all eight paths:
