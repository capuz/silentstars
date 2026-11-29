---
repo: "getcarne/carne"
name: "carne"
description: "Yeah, another JavaScript runtime! Written in Nim language"
readmeQualityOk: true
url: "https://github.com/getcarne/carne"
homepage: "https://getcarne.github.io/docs/"
language: "Nim"
languages: ["Nim"]
languagePcts: [87]
topics: ["javascript", "js", "nim", "nim-lang", "runtime", "javascriptcore", "bundler", "toys"]
stars: 18
forks: 1
openIssues: 0
closedIssues: 3
watchers: 2
contributors: 3
recentReleases: 8
createdAt: "2026-10-28T20:18:35Z"
lastCommitAt: "2026-11-29T12:24:55Z"
lastReleaseAt: "2026-11-27T18:15:44Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 55
maintainers: ["georgelemon", "bobbyshop-vui"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1437587307/e991b0a6-04f2-45c1-8a11-2f318b69f817"
discussionCount: 0
---

Carne /kär-nē/ &bullet; a JavaScript runtime 👑 Written in Nim language

> **Note**
>
> Carne is still experimental: it runs on macOS and Linux
> (Linux needs `libjavascriptcoregtk-4.1-dev` installed), the `std/*` API
> may change between 0.x releases. Entry scripts support
> top-level `await`; package `require()` remains synchronous. Not recommended
> for production yet, but the full test suite passes on both platforms
> and every example below is covered by it.

## About
A JavaScript runtime based on JavaScriptCore and Nim! No drama, no overhype. With a rich
standard library, so you don't need npm anymore! Still, it ships with an efficient package manager that
abolishes `node_modules` and keeps dependencies in one shared global store instead.
