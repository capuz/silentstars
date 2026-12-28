---
repo: "buggins/dlangide"
name: "dlangide"
description: "D language IDE based on DlangUI"
readmeQualityOk: true
url: "https://github.com/buggins/dlangide"
language: "D"
languages: ["D"]
languagePcts: [99]
topics: ["d", "dcd", "dub", "gdb", "dlangui", "ide", "osx", "ldc", "linux", "windows"]
stars: 500
forks: 59
openIssues: 34
closedIssues: 525
watchers: 34
contributors: 26
recentReleases: 0
createdAt: "2014-07-03T06:15:40Z"
lastCommitAt: "2026-12-28T13:32:50Z"
lastReleaseAt: "2017-09-05T11:16:49Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 99
undervaluedScore: 35
maintainers: ["buggins"]
openGraphImageUrl: "https://opengraph.githubassets.com/d5c4e39ad0ebe78edc1aebcf2f31e4125910506c0230ca6b76369ca1c35335d8/buggins/dlangide"
---

Dlang IDE
=========

Cross platform D language IDE written in D using the [DlangUI](https://github.com/buggins/dlangui) library.
It works on Windows, Linux and macOS, and can also run in a text console.

Features
--------

* Projects:
  * DUB project format (dub.json or dub.sdl); dependency projects are shown in the workspace tree
  * New project wizard
  * Project specific settings: configuration, command line arguments, working directory
* Build and run:
  * Build, rebuild, clean and run projects with DUB; DUB package configuration selection (contributed by NCrashed); DUB dependencies update
  * Toolchain settings for DMD, LDC and GDC
  * Build log highlight and navigation to the place of an error or warning by clicking on a log line (contributed by Extrawurst)
  * Programs run in the internal terminal (Output panel) on Linux and macOS, or in an external terminal
  * Run single files with rdmd
* Debugging with GDB (Linux, macOS) or mago-mi (Windows): breakpoints, stepping, call stack, local variables and function parameters
* Source editor:
  * Syntax highlight for D, JSON, DML and Diet templates (`.dt`)
  * Autocompletion while typing and by Ctrl+Space or Ctrl+Shift+G (using…
