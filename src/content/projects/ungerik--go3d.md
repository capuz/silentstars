---
repo: "ungerik/go3d"
name: "go3d"
description: "A performance oriented 2D/3D math package for Go"
readmeQualityOk: true
url: "https://github.com/ungerik/go3d"
language: "Go"
languages: ["Go"]
languagePcts: [100]
stars: 345
forks: 51
openIssues: 0
closedIssues: 12
watchers: 8
contributors: 14
recentReleases: 0
createdAt: "2011-06-27T13:02:26Z"
lastCommitAt: "2026-12-28T12:15:10Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 92
undervaluedScore: 23
maintainers: ["ungerik", "mislam09", "Lelevinson"]
openGraphImageUrl: "https://opengraph.githubassets.com/d25ade96dc27bfe2bf6eccd1c8c2dd3db49bad904562ba7cd40f063fb123d42a/ungerik/go3d"
---

# go3d

Performance-oriented 3D math library for Go, optimized for graphics programming, game development, and scientific computing.

## Features

- **Zero-allocation value types**: Stack-allocated arrays for maximum performance
- **Dual precision**: Both float32 and float64 versions of all types
- **Method chaining**: In-place operations return `*T` for fluent API
- **Immutable operations**: Past-tense methods return copies without modifying originals
- **OpenGL compatible**: Column-major matrices, right-handed coordinates
- **Cache-friendly**: Optimized data structures for modern CPU caches
- **Well-tested**: Comprehensive test coverage with benchmarks

## Documentation

Full documentation is organized under [`docs/`](https://github.com/ungerik/go3d/blob/HEAD/docs/) following the Diataxis framework:
