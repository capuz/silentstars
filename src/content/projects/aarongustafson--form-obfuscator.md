---
repo: "aarongustafson/form-obfuscator"
name: "form-obfuscator"
description: "Makes fields legible on focus and obfuscated on blur."
readmeQualityOk: true
url: "https://github.com/aarongustafson/form-obfuscator"
homepage: "https://aarongustafson.github.io/form-obfuscator/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["forms", "obfuscation", "privacy", "web-components"]
stars: 8
forks: 0
openIssues: 2
closedIssues: 3
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2024-08-20T21:23:59Z"
lastCommitAt: "2026-12-03T02:53:52Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 87
undervaluedScore: 55
maintainers: ["aarongustafson"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/845236741/fa00fc2d-a633-42a5-8d82-482d6847851e"
fundingLinks: ["GITHUB:https://github.com/aarongustafson", "THANKS_DEV:https://thanks.dev/u/gh/aarongustafson"]
---

# Form Field Obfuscation Web Component

`<form-obfuscator>` masks input values when fields lose focus and reveals them
for editing when they receive focus. It also masks initial values on setup.
This is display masking, not encryption: scripts and form submission can still
access the actual values. Without JavaScript, the native fields stay readable
and editable.

## Demos

- [Live Demo](https://aarongustafson.github.io/form-obfuscator/demo/) ([Source](https://github.com/aarongustafson/form-obfuscator/blob/HEAD/demo/index.html))
- [Unpkg CDN Demo](https://aarongustafson.github.io/form-obfuscator/demo/unpkg.html) ([Source](https://github.com/aarongustafson/form-obfuscator/blob/HEAD/demo/unpkg.html))
- [ESM Demo](https://aarongustafson.github.io/form-obfuscator/demo/esm.html) ([Source](https://github.com/aarongustafson/form-obfuscator/blob/HEAD/demo/esm.html))

## Installation

```bash
npm install @aarongustafson/form-obfuscator
```

## Usage

Wrap a labeled text input in `<form-obfuscator>` and register the element:
