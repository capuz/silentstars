---
repo: "essentialkaos/ek"
name: "ek"
description: "Auxiliary packages for Go"
readmeQualityOk: true
url: "https://github.com/essentialkaos/ek"
homepage: "https://kaos.sh/g/ek.v14"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["golang", "auxiliary", "golang-package"]
stars: 49
forks: 5
openIssues: 0
closedIssues: 2
watchers: 4
contributors: 2
recentReleases: 0
createdAt: "2015-11-13T06:01:57Z"
lastCommitAt: "2026-12-14T09:41:26Z"
lastReleaseAt: "2016-01-05T12:00:18Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 95
undervaluedScore: 57
maintainers: ["andyone", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/3ba7a2b67f4452b603e64365c899079c66e69bab031e5ac4f26227216b347562/essentialkaos/ek"
---

Auxiliary packages for [Go 1.26+](https://github.com/essentialkaos/.github/blob/master/GO-VERSION-SUPPORT.md).

### Platform support

Currently we support Linux and macOS (_except some packages_). All packages have stubs for unsupported platforms (_for autocomplete_).

> **Note**
>
> Some packages cannot be used on some platforms, such as the `fsutil` package, which cannot be used on Windows because it uses syscalls, or `system` subpackages that require [procfs](https://en.wikipedia.org/wiki/Procfs). But you can still write code on these platforms, because almost all packages have stubs with information about all the constants, variables, and functions available on other platforms. For example, Sublime with [LSP](https://lsp.sublimetext.io) on Windows will show all the information about methods that are only available on the Linux platform. All stub descriptions contain the ❗ symbol at the beginning to indicate unsupported code. Code with stubs can be compiled, but any method call from stubs will cause panic.
