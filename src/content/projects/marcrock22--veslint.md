---
repo: "MARCROCK22/veslint"
name: "veslint"
description: "A TypeScript linter in V that talks to TypeScript 7 (tsc --api) directly"
readmeQualityOk: true
url: "https://github.com/MARCROCK22/veslint"
language: "V"
languages: ["V"]
languagePcts: [64]
stars: 6
forks: 1
openIssues: 0
closedIssues: 4
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-11-12T14:33:04Z"
lastCommitAt: "2026-12-14T10:03:38Z"
lastReleaseAt: "2026-11-13T08:36:42Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 100
undervaluedScore: 65
maintainers: ["MARCROCK22"]
openGraphImageUrl: "https://opengraph.githubassets.com/d72fd76c4aaf4c0b84a40ed98bbbccd49abaf32903d2f5654a9d67d1206698c7/MARCROCK22/veslint"
---

# veslint

veslint lints TypeScript with ESLint's rules, without ESLint. It parses the code and gets its types with the native TypeScript 7 compiler linked into veslint itself, and needs no JavaScript runtime to lint.

- **Same results as ESLint.** The rules of ESLint, typescript-eslint, eslint-plugin-unicorn, @stylistic/eslint-plugin, eslint-plugin-perfectionist, @eslint-community/eslint-plugin-eslint-comments, eslint-plugin-promise, eslint-plugin-regexp, eslint-plugin-import-x, eslint-plugin-react, eslint-plugin-react-hooks, eslint-plugin-jsx-a11y and @slipher/eslint-plugin are ported to V. They report the same problems, with the same messages, positions, fixes and suggestions.
- **Your ESLint configuration.** veslint reads `eslint.config.*`, the directive comments (`// eslint-disable-next-line`, `/* eslint rule: … */`, `/* global */`) and rule options. A rule it does not have yet is skipped with a warning.
- **Fast.** 7 to 15 times faster than ESLint on whole projects with the same results, and faster than ESLint and oxlint at re-linting a file with type-aware rules as you type (see [Speed](#speed)).
