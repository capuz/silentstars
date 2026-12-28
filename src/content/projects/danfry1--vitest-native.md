---
repo: "danfry1/vitest-native"
name: "vitest-native"
description: "Test React Native with Vitest - against real React Native, or a fast mock. One plugin, zero config."
readmeQualityOk: true
url: "https://github.com/danfry1/vitest-native"
homepage: "https://vitest-native.danfry.dev"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [74, 25]
topics: ["expo", "jest", "mocking", "react", "react-native", "react-native-testing-library", "testing", "testing-library", "typescript", "unit-testing"]
stars: 69
forks: 2
openIssues: 68
closedIssues: 182
watchers: 0
contributors: 9
recentReleases: 0
createdAt: "2026-03-07T20:54:06Z"
lastCommitAt: "2026-12-28T13:53:06Z"
lastReleaseAt: "2026-06-21T20:02:13Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 93
undervaluedScore: 43
maintainers: ["danfry1", "dependabot[bot]", "swey"]
openGraphImageUrl: "https://opengraph.githubassets.com/4af128bdbc60d6c1fde101e42a7064794546e71e6fa570ad6fd7761ec28c0a70/danfry1/vitest-native"
discussionCount: 0
---

**Test React Native with Vitest, against real React Native.**

vitest-native is a Vitest plugin. Your tests run React Native's real JavaScript, the same code
that ships in your app, and only the native modules and native host components are mocked.
It works the same for bare React Native and Expo apps.

**📖 Documentation: [vitest-native.danfry.dev](https://vitest-native.danfry.dev/)**

## Why not Jest's preset?

Jest's React Native preset also runs real React Native JavaScript, but it swaps the core components
(`View`, `Text`, `ScrollView`, `TextInput`, `Image`, `Modal`) for simple stand-ins. vitest-native's
mock boundary sits lower, so your tests run React Native's real component code.

| | Jest + RN preset | vitest-native |
|---|---|---|
| Core components (`View`, `Text`, …) | Stand-ins | Real |
| Native modules and host components | Mocked | Mocked |
| Rendered host names | `View`, `Text` | `RCTView`, `RCTText` |
