---
repo: "chipsalliance/UHDM"
name: "UHDM"
description: "Universal Hardware Data Model. A complete modeling of the IEEE SystemVerilog and VHDL Object Model with VPI Interface, Elaborator, Serialization, Visitor and Listener. Used as a compiled interchange format in between SystemVerilog/VHDL tools. Compiles on Linux gcc, Windows msys2-gcc & msvc, OsX"
readmeQualityOk: true
url: "https://github.com/chipsalliance/UHDM"
language: "C++"
languages: ["C++"]
languagePcts: [82]
topics: ["vpi-api", "vpi-interface", "systemverilog", "listener", "serialization", "ieee-standard"]
stars: 272
forks: 48
openIssues: 0
closedIssues: 124
watchers: 14
contributors: 51
recentReleases: 5
createdAt: "2019-12-13T04:25:50Z"
lastCommitAt: "2026-12-26T12:00:36Z"
lastReleaseAt: "2026-11-28T05:39:03Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "release_machine"]
healthScore: 100
undervaluedScore: 44
maintainers: ["alaindargelas", "hzeller"]
openGraphImageUrl: "https://opengraph.githubassets.com/882471ee6b37b53cdc02e0a4dcc4f47a9c5b56e8be4892eccd2a24d5e9daf39d/chipsalliance/UHDM"
discussionCount: 6
---

# Universal Hardware Data Model (UHDM)

# Presentation
* [WOSET 2020 Paper and Presentation](https://woset-workshop.github.io/WOSET2020.html#article-10)
* [UHDM Presentation](https://docs.google.com/presentation/d/1evu8aBWMFwi_UrK-DfWXowfsXM4Bp9knQuHV24lwkPc/edit#slide=id.p)

# Purpose

 * Auto generate a concrete C++ implementation of the SystemVerilog Object Model following the IEEE standard object model, with VHDL-2019 designs carried in the same model (Alpha, see [VHDL](#vhdl-2019-alpha))
 * Auto generate a standard VPI interface as a facade to the C++ model
 * Auto generate a serialization/deserialization of the data model
 * Auto generate a Visitor (Walker) function that exercise the entire VPI interface (used in uhdm-dump executable)
 * Auto generate a C++ Listener Design Pattern that traverse the entire VPI data model (used in uhdm-listener executable)
 * Auto generate an Elaborator that uniquifies nets, variables...
