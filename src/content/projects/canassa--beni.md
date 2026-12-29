---
repo: "canassa/beni"
name: "beni"
description: "Typed functional programming for JavaScript: no runtime errors, colorless functions, fast compiler"
readmeQualityOk: true
url: "https://github.com/canassa/beni"
language: "Elm"
languages: ["Elm", "Zig"]
languagePcts: [60, 28]
stars: 47
forks: 1
openIssues: 922
closedIssues: 1125
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-09-13T15:37:41Z"
lastCommitAt: "2026-12-29T00:09:19Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 91
undervaluedScore: 32
maintainers: ["canassa"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1368528193/5ed83095-a1ae-4948-8b06-b632fd6af68b"
---

# Beni

Beni is a statically typed functional language in the ML family that compiles
to JavaScript.

- **Fast compiler**: written in Zig, 768K lines/s on one core, 6× faster than TypeScript 7.
- **No runtime errors**: no `null`, no `undefined`, no exceptions.
- **Hindley–Milner type inference**: annotations are optional.
- **Colorless functions**: no `async` or `await`; the runtime handles waiting.
- **Fast UI**: compiled templates, as fast as Solid, 1.4 kB for an empty page.

```elm
type Shape
    = Circle Float
    | Rect Float Float

area : Shape → Float
area shape =
    case shape of
        Circle r →
            pi * r * r

        Rect w h →
            w * h

largest : List Shape, Int → List (Shape × Float)
largest shapes n =
    shapes
        ▷ List.map λs → ( s, area s )
        ▷ List.filter λ( _, a ) → a ≥ 1.0
        ▷ List.sortBy λ( _, a ) → -a
        ▷ List.take n
```

## The language

### Custom types and pattern matching

A custom type lists every shape a value can take. A `case` must handle all of
them, so adding a new shape later points you at every place that needs to
change.
