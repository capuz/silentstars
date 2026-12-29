---
repo: "fgdorais/lean4-unicode-basic"
name: "lean4-unicode-basic"
description: "Basic Unicode support for Lean 4"
readmeQualityOk: true
url: "https://github.com/fgdorais/lean4-unicode-basic"
language: "C"
languages: ["C", "Lean"]
languagePcts: [61, 38]
topics: ["lean", "lean4"]
stars: 16
forks: 18
openIssues: 1
closedIssues: 11
watchers: 2
contributors: 12
recentReleases: 0
createdAt: "2023-03-11T15:23:41Z"
lastCommitAt: "2026-12-29T08:06:38Z"
lastReleaseAt: "2025-04-01T18:26:15Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 95
undervaluedScore: 78
maintainers: ["fgdorais", "Garmelon", "haraldschilly"]
openGraphImageUrl: "https://opengraph.githubassets.com/391910cf0dae6b74801476556541a68b2d62c27b35dbcbc6cb4794d5ab0ba678/fgdorais/lean4-unicode-basic"
---

# Lean 4 / Unicode Basic

Basic Unicode support for Lean 4.

Unicode properties that are currently supported by `UnicodeBasic` include:

* `Alphabetic`
* `Bidi_Class`
* `Bidi_Control`
* `Bidi_Mirrored`
* `Canonical_Combining_Class`
* `Case_Folding`
* `Case_Ignorable`
* `Cased`
* `Decomposition_Mapping`
* `Decomposition_Type`
* `Default_Ignorable_Code_Point`
* `General_Category`
* `Hex_Digit`
* `ID_Compat_Math_Continue`
* `ID_Compat_Math_Start`
* `ID_Continue`
* `ID_Start`
* `Lowercase`
* `Math`
* `Name`
* `Noncharacter_Code_Point`
* `Numeric_Type`
* `Numeric_Value`
* `Pattern_Syntax`
* `Pattern_White_Space`
* `Script`
* `Script_Extensions`
* `Simple_Case_Folding`
* `Simple_Lowercase_Mapping`
* `Simple_Titlecase_Mapping`
* `Simple_Uppercase_Mapping`
* `Uppercase`
* `White_Space`
* `XID_Continue`
* `XID_Start`

To keep the `UnicodeBasic` library lightweight, only commonly used properties can be supported. If you need a property not yet in the list above, please submit a feature request!

## The Lean4 / Unicode family

This library is one of a small family of Lean 4 Unicode libraries. Each one has a narrow job, so
you only depend on what you need.
