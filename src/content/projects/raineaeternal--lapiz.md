---
repo: "raineaeternal/Lapiz"
name: "Lapiz"
description: "Port of SiraUtil's features to Quest"
readmeQualityOk: true
url: "https://github.com/raineaeternal/Lapiz"
language: "C++"
languages: ["C++"]
languagePcts: [99]
stars: 13
forks: 8
openIssues: 1
closedIssues: 12
watchers: 2
contributors: 12
recentReleases: 0
createdAt: "2022-01-31T23:26:55Z"
lastCommitAt: "2026-12-17T10:22:05Z"
lastReleaseAt: "2022-09-07T23:01:12Z"
status: "thriving"
tags: ["hidden_gem", "funded", "fork_magnet"]
healthScore: 83
undervaluedScore: 49
maintainers: ["raineaeternal", "FrozenAlex", "Fernthedev"]
openGraphImageUrl: "https://opengraph.githubassets.com/586f674e5c187df7c6abab262fc2141d11429429ef8f193742101c15b124d483/raineaeternal/Lapiz"
fundingLinks: ["KO_FI:https://ko-fi.com/rainymods"]
discussionCount: 0
---

# Lapiz

Port of [SiraUtil's](https://github.com/Auros/SiraUtil) features to Quest.

### What is Lapiz?

Lapiz is a library that abstracts the more difficult and tedious parts of [Zenject](https://github.com/modesttree/Zenject) away from you, making your life easier. The goal of Lapiz is to make features more accessible, and have Dependency Injection more a staple feature of Quest Beat Saber mods.

### I got this installed... Do I need it?

Probably! There might be mods that require it and uses its providers or its features to make their mod work!

## Building

Use QPM2, CMake, Ninja and the Android NDK specified in `qpm2.json`.

```sh
qpm2 ndk resolve
qpm2 restore
qpm2 qmod zip
```

The release package is `Lapiz.qmod`. Run `qpm2 s tests` to package the existing on-device tests separately.

## For Developers

Zenject can be tedious to do in C++, especially if you don't know how to do this stuff. If you need help, please do send a message in #quest-mod-dev in [BSMG](https://github.com/raineaeternal/Lapiz/blob/HEAD/discord.gg/beatsabermods) and I will get back to you as soon as I'm able.
