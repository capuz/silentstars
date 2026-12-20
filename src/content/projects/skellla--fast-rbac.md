---
repo: "SkeLLLa/fast-rbac"
name: "fast-rbac"
description: "Fast RBAC implementation for node.js and browsers."
readmeQualityOk: true
url: "https://github.com/SkeLLLa/fast-rbac"
homepage: "https://www.comebackalive.in.ua/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [86]
topics: ["rbac", "acl", "authorization", "nodejs", "javascript"]
stars: 22
forks: 4
openIssues: 2
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 1
createdAt: "2019-05-31T14:07:55Z"
lastCommitAt: "2026-12-20T14:57:11Z"
lastReleaseAt: "2026-12-20T14:57:41Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 68
undervaluedScore: 35
maintainers: ["SkeLLLa"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/189604322/727f7600-8612-11e9-9b09-2d28fa88d465"
---

# fast-rbac

Implementation of RBAC module tuned to be fast

Main rules:

- No RegEx
- O(1) time complexity for checking rules
- Wildcard and inherited rules caching
- No foolproof checks (use docs, jsdoc, types and implement those checks on your side if necessary)
- Zero dependency

## ToC

- [fast-rbac](#fast-rbac)
  - [ToC](#toc)
  - [Installation](#installation)
  - [Features and requirements](#features-and-requirements)
    - [Browser support](#browser-support)
    - [Benchmark results](#benchmark-results)
  - [Usage](#usage)
  - [ToDo List](#todo-list)
  - [Docs](#docs)
  - [Changelog](#changelog)
  - [Security](#security)
  - [Repos info](#repos-info)
  - [See also](#see-also)
  - [License](#license)

## Installation

```sh
npm i fast-rbac --save
```

## Features and requirements

- Wildcard rules support
- Inheritance support
- Typescript support
- Prebuilt browser amd and system modules
- It's fast

---

- Node.js `>=8.0.0`.

### Browser support

For using this lib in browser it provides three options:
