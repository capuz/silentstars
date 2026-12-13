---
repo: "acgetchell/la-stack"
name: "la-stack"
description: "Fast, stack-allocated linear algebra for fixed dimensions"
readmeQualityOk: true
url: "https://github.com/acgetchell/la-stack"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [75, 22]
topics: ["const-generics", "exact-arithmetic", "geometry", "linear-algebra", "robust-predicates"]
stars: 6
forks: 0
openIssues: 4
closedIssues: 116
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2025-12-14T22:45:53Z"
lastCommitAt: "2026-12-13T18:13:19Z"
lastReleaseAt: "2026-04-21T06:07:00Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 75
maintainers: ["acgetchell", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/dddde2013dc38c47fb9a448d0bd0b134ae835b04ecc944de2954a8d894b97058/acgetchell/la-stack"
---

# la-stack

Fast, stack-allocated linear algebra for fixed dimensions in Rust.

This crate grew from the need to support [`delaunay`](https://crates.io/crates/delaunay) with fast, stack-allocated linear algebra primitives and algorithms
while keeping the API intentionally small and explicit.

## Contents

- [Introduction](#-introduction)
- [Use this crate when](#-use-this-crate-when)
- [Quickstart](#-quickstart)
- [Scalar and bounded-value types](#-scalar-and-bounded-value-types)
- [API at a glance](#-api-at-a-glance)
- [Features](#-features)
  - [Adaptive determinant filtering (D ≤ 4)](#adaptive-determinant-filtering-d--4)
  - [Certified dot products and affine differences](#certified-dot-products-and-affine-differences)
  - [Compile-time determinants (D ≤ 4)](#compile-time-determinants-d--4)
  - [Exact arithmetic](#exact-arithmetic-exact-feature)
  - [LDLT determinant](#ldlt-determinant)
  - [LU solve](#lu-solve)
  - [Outward-rounded interval determinants](#outward-rounded-interval-determinants)
  - [Overflow-safe Euclidean norms](#overflow-safe-euclidean-norms)
  - [Unsigned vector angles](#unsigned-vector-angles)
- [Mathematical basis](#-mathematical-basis)
-…
