---
repo: "nytrix-lang/nytrix"
name: "nytrix"
description: "Systems Programming Language."
readmeQualityOk: true
url: "https://github.com/nytrix-lang/nytrix"
homepage: "https://nytrix.x3ric.com"
language: "C"
languages: ["C", "Common Lisp"]
languagePcts: [66, 31]
topics: ["language", "compiler", "nytrix", "ny", "programming-language"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-01-12T00:08:12Z"
lastCommitAt: "2026-11-28T12:12:19Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 80
undervaluedScore: 65
maintainers: ["x3ric"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1132433112/ad3dc676-4932-4229-9605-718186166509"
fundingLinks: ["GITHUB:https://github.com/nytrix-lang"]
discussionCount: 0
---

# Nytrix

[Website](https://nytrix.x3ric.com/) · [Changelog](https://github.com/nytrix-lang/nytrix/blob/HEAD/etc/docs/CHANGELOG.md)

Statically typed for native performance, comptime generation, and low-level control.

## First program

```ny
use core

fn greet(str name) str {
    "Hello, " + name + "!"
}

print(greet("Nytrix"))
assert(greet("Nytrix") == "Hello, Nytrix!", "greet")
```

Run it:

```bash
./make ny -run hello.ny
```

Or build a native executable:

```bash
./make ny -o hello hello.ny
./hello
```

Source can also be run directly from a URL:

```bash
./make ny https://raw.githubusercontent.com/nytrix-lang/nytrix/refs/heads/main/etc/labs/ytool.ny
```

## Install

```bash
chmod +x make
./make
./make install
ny --version
```

If `./make` cannot be executed directly:

```bash
python3 ./make
```

## Language

### Data

```ny
use core

enum Shape {
    Circle(int radius),
    Empty
}

fn area(shape) int {
    match shape {
        Shape.Circle(r) -> r * r
        Shape.Empty -> 0
    }
}

assert(area(Shape.Circle(4)) == 16, "area")
```

ADT payloads use `Type name` in declarations and positional values in
constructors and match patterns.
