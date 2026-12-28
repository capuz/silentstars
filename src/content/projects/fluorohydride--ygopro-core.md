---
repo: "Fluorohydride/ygopro-core"
name: "ygopro-core"
description: "ygopro script engine."
readmeQualityOk: true
url: "https://github.com/Fluorohydride/ygopro-core"
language: "C++"
languages: ["C++"]
languagePcts: [99]
stars: 432
forks: 184
openIssues: 26
closedIssues: 85
watchers: 24
contributors: 24
recentReleases: 0
createdAt: "2015-09-25T13:03:01Z"
lastCommitAt: "2026-12-28T12:14:57Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 88
undervaluedScore: 28
maintainers: ["salix5", "mercury233", "Wind2009-Louse"]
openGraphImageUrl: "https://opengraph.githubassets.com/baedff06afbe80bc40a8de119836acaeeae567da50a678442bab04975b1fc902/Fluorohydride/ygopro-core"
---

# YGOPro script engine

## Introduction
The core logic and lua script processor of YGOPro. This library can be made external of the project and used to power server technologies. It maintains a state engine that is manipulated by Lua scripts using manipulation functions it exposes.

## Compiling
In most cases, what you want to compile is the main program of YGOPro. You should refer to the main YGOPro project's [wiki](https://github.com/Fluorohydride/ygopro/wiki).
If you want to compile the dynamic link library of this repository (ocgcore.dll), you can refer to [this script](https://github.com/Fluorohydride/ygopro-core/blob/master/.github/workflows/build.yml).

## Exposed Functions

The 3 functions need to be provided to the core so it can get card and database information.
- `void set_script_reader(script_reader f);`  
Interface provided returns scripts based on number that corresponds to a lua file, send in a string.

- `void set_card_reader(card_reader f);`  
Interface provided function that provides database information from the `datas` table of `cards.cdb`.

- `void set_message_handler(message_handler f);`  
Interface provided function that handles error messages.
