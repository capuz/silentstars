---
repo: "RebelTechnology/OwlProgram"
name: "OwlProgram"
description: "SDK for building dynamically loaded OWL patches"
readmeQualityOk: true
url: "https://github.com/RebelTechnology/OwlProgram"
language: "C"
languages: ["C"]
languagePcts: [93]
stars: 38
forks: 23
openIssues: 16
closedIssues: 53
watchers: 7
contributors: 11
recentReleases: 2
createdAt: "2015-02-16T10:54:55Z"
lastCommitAt: "2026-11-30T14:15:40Z"
lastReleaseAt: "2026-11-27T20:49:43Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 92
undervaluedScore: 63
maintainers: ["pingdynasty", "dromer"]
openGraphImageUrl: "https://opengraph.githubassets.com/6bfd544f5e79b4f18abd74ad13a3d7ebbb1903cb1dbaec88f6bbe7c235afd002/RebelTechnology/OwlProgram"
---

# OwlProgram
Dynamically loaded OWL program.

OwlProgram is the patch build environment for the OWL Pedal, OWL Modular, Magus, Wizard and Alchemist products from Rebel Technology. For more details see [www.rebeltech.org](https://www.rebeltech.org), the [community forum](https://github.com/RebelTechnology/OwlProgram/blob/HEAD/community.rebeltech.org), or refer to [www.openwarelab.org](https://www.openwarelab.org/) for documentation.

It is used to build, run and store patches written in Pure Data, FAUST, Max Gen, SOUL, Maximilian and C++.

# Instructions

## Prerequisites
* gcc arm compiler (to make patch binary) [[1]](#ref1)
* FirmwareSender (to make, load and store sysex) [[2]](#ref2)
* emcc (to make web) [[3]](#ref3)
* faust2owl (to compile FAUST patches) [[4]](#ref4)
* The Heavy `hvcc` compiler (to compile PD patches) [[5]](#ref5)
* The `soul` compiler (to compile SOUL patches) [[6]](#ref6)
* gcc native compiler (to test locally) [[9]](#ref9)

* On Windows, you'll need a MAKE utility [[7]](#ref7).  You'll also need to open compile.mk and point TOOLROOT to your gcc installation directory, using a path string without spaces (such as using 8.3 filenames).
