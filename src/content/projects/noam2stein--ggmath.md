---
repo: "Noam2Stein/ggmath"
name: "ggmath"
description: "A linear algebra library for games and graphics supporting SIMD and generics."
readmeQualityOk: true
url: "https://github.com/Noam2Stein/ggmath"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["simd", "game-development", "linear-algebra", "geometric-algebra", "vector"]
stars: 8
forks: 0
openIssues: 7
closedIssues: 5
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2024-07-25T08:06:06Z"
lastCommitAt: "2026-12-22T08:54:41Z"
lastReleaseAt: "2026-03-22T20:58:59Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 83
undervaluedScore: 45
maintainers: ["Noam2Stein"]
openGraphImageUrl: "https://opengraph.githubassets.com/78f9f6fbf4a4e610127edf804b554f9a9bfb806c4f6fa9ebe416cdcebb571828/Noam2Stein/ggmath"
discussionCount: 0
---

# `ggmath`

A linear algebra library for games and graphics supporting SIMD and generics.

- Vectors: [`Vec2<T>`], [`Vec3<T>`], [`Vec4<T>`]
- Square Matrices: [`Mat2<T>`], [`Mat3<T>`], [`Mat4<T>`]
- Affine Transforms: [`Affine2<T>`], [`Affine3<T>`]
- Projective Transforms: [`Proj2<T>`], [`Proj3<T>`]
- Rotations: [`Rot2<T>`], [`Rotor3<T>`]
- Vector Masks: [`Mask2<T>`], [`Mask3<T>`], [`Mask4<T>`]

SIMD variants:

- Vectors: [`Vec2A<T>`], [`Vec3A<T>`], [`Vec4A<T>`]
- Square Matrices: [`Mat2A<T>`], [`Mat3A<T>`], [`Mat4A<T>`]
- Affine Transforms: [`Affine2A<T>`], [`Affine3A<T>`]
- Projective Transforms: [`Proj2A<T>`], [`Proj3A<T>`]
- Rotations: [`Rot2A<T>`], [`Rotor3A<T>`]
- Vector Masks: [`Mask2A<T>`], [`Mask3A<T>`], [`Mask4A<T>`]

Underlying generic types:

- [`Vector<N, T, A>`]
- [`Matrix<N, T, A>`]
- [`Affine<N, T, A>`]
- [`Projective<N, T, A>`]
- [`Rotation2<T, A>`]
- [`Rotor<N, T, A>`]
- [`Mask<N, T, A>`]

## Type overview

`ggmath` provides types for vectors, and common vector transformations. There
are also vector-mask types, which represent vectors of booleans, but those only
exist for SIMD optimization purposes.
