---
repo: "webOSArchive/Lunacy"
name: "Lunacy"
description: "webOS application environment for Android"
readmeQualityOk: true
url: "https://github.com/webOSArchive/Lunacy"
homepage: "https://www.webosarchive.org/lunacy"
language: "JavaScript"
languages: ["JavaScript", "Kotlin"]
languagePcts: [63, 22]
topics: ["android", "enyo", "mojo", "webos"]
stars: 18
forks: 3
openIssues: 1
closedIssues: 4
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-09-19T21:13:20Z"
lastCommitAt: "2026-12-10T15:54:13Z"
lastReleaseAt: "2026-10-09T17:42:16Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 95
undervaluedScore: 55
maintainers: ["codepoet80", "alan-morford"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1377618842/1f554be5-864e-4f4e-967c-7b57776b9799"
---

# Lunacy

**Run legacy webOS apps on modern Android phones and tablets, inside a shell that looks and
feels like webOS.**

webOS apps were HTML and JavaScript. They loaded their framework (Enyo or Mojo) from the OS,
ran as cards in the Luna system shell, and talked to the system over the Luna service bus
(`palm://…`). The devices are more than a decade old, but the apps are still good. Most of
them never needed Palm's hardware. They needed Palm's *contract*.

Lunacy provides that contract on Android.

## How it works

Lunacy re-implements the contract, not the OS:
