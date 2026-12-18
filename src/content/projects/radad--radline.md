---
repo: "RadAd/RadLine"
name: "RadLine"
description: "Improved command line completion for cmd.exe"
readmeQualityOk: true
url: "https://github.com/RadAd/RadLine"
homepage: "https://radad.github.io/releases.html?repo=RadAd%2FRadLine"
language: "C++"
languages: ["C++", "Lua", "C"]
languagePcts: [45, 31, 24]
topics: ["win32", "console", "cmd", "windows", "appveyor"]
stars: 5
forks: 1
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2019-06-06T01:07:05Z"
lastCommitAt: "2026-12-18T05:39:40Z"
lastReleaseAt: "2025-07-06T03:26:45Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 69
undervaluedScore: 56
maintainers: ["RadAd"]
openGraphImageUrl: "https://opengraph.githubassets.com/7fa3dec2f2c3b79cbe93a4e3f7e2b4d5569facdb2108f940e5c23fb4b96d63bb/RadAd/RadLine"
---

RadLine
=======

Improved command line completion for cmd.exe

Dependencies
-------
+  [](https://github.com/m417z/minhook/commits/multihook/)

Details
-------

`RLoadDll.exe` injects the `RadLine.dll` into `cmd.exe` process.

On startup the `RadLine.dll` replaces the `ReadConsole` function with its own. This allows it to intercept the command line completion behaviour.

Command line completion
-----------------------

This was the main reason for creating this utility. Completion is looked up using the lua script [RadLine.lua](https://github.com/RadAd/RadLine/blob/HEAD/RadLine.lua).
The function `FindPotential` is called with the current command line and returns an array of potential matches.
The matches are then listed under the current line.

Customizing
-----------

RadLine looks for its scripts in these folders, first match wins:

1. `%LOCALAPPDATA%\RadSoft\RadLine` - your own customizations
2. `Site` in the folder `RadLine.dll` is in - customizations for every user of the computer
3. the folder `RadLine.dll` is in - the installed scripts
