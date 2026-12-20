---
repo: "ralovich/antpm"
name: "antpm"
description: "ANT+minus (ANT / ANT+ / ANT-FS)"
readmeQualityOk: true
url: "https://github.com/ralovich/antpm"
language: "C++"
languages: ["C++"]
languagePcts: [74]
topics: ["ant", "ant-fs", "ant-plus"]
stars: 36
forks: 10
openIssues: 0
closedIssues: 0
watchers: 4
contributors: 5
recentReleases: 0
createdAt: "2013-09-13T11:06:10Z"
lastCommitAt: "2026-12-20T14:55:05Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 71
undervaluedScore: 42
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/8ef219ffb6627a431818e1eec9659260859a464b1e25f67591ecefa83a87b242/ralovich/antpm"
---

# [ANT+minus](https://github.com/ralovich/antpm)

Userspace implementation of a wire protocol similar to the ANT/ANT+/ANT-FS protocols. The goal is to be able to communicate with the Forerunner 310XT watch (or any other ANT/ANT+/ANT-FS capable device) in order to retrieve sports tracks (FIT and GPX files). The C++ implementation is currently available under Linux, Mac and Win. Communication with watches other than the 310XT might (610, 910XT, and Swim are likely) work, but are untested. This project currently does not yet support Forerunner 405/410, but work is underway for 405/410 support. Please report your experience to help improving the software.

## Downloading sports tracks (FIT and GPX files)

Plug your ANT stick to a USB port and just run `antpm-downloader`. For more information, run `antpm-downloader --help`. Downloaded sports tracks (FIT and GPX files) will be stored in `~/.config/antpm/` (or `%USERPROFILE%/.config/antpm/` on Windows).

## Converting FIT files to GPX

Use `antpm-fit2gpx` to convert FIT files to GPX.
