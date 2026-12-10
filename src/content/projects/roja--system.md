---
repo: "roja/system"
name: "system"
description: "System is a pure ruby interface to gather current systems information; OS, CPU, Filesystem etc..."
readmeQualityOk: true
url: "https://github.com/roja/system"
language: "Ruby"
languages: ["Ruby"]
languagePcts: [100]
stars: 31
forks: 0
openIssues: 2
closedIssues: 11
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2010-01-23T19:59:32Z"
lastCommitAt: "2026-12-10T15:56:27Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 97
undervaluedScore: 57
maintainers: ["roja"]
openGraphImageUrl: "https://opengraph.githubassets.com/0966fcdd6faeee70a53c679b569c291c9b103885c1f966d6cc6093cbada3f8ee/roja/system"
---

System tells a Ruby program what it's running on: the operating system, how many CPUs it has and how many it may use,
how much memory there is, and how long the machine has been up. It also says how busy it is, what's mounted and what
is in the environment. It asks the platform's own sources for each answer, so there's nothing to compile and nothing else to
install.

Ryan Scott Lewis and I wrote it in 2010, because my research needed a program to know what kind of machine it was on and
how much it could ask of it. It sat quietly for years while people kept finding it, so this release brings it up to date
and finally builds the memory, uptime, load and disk parts the old README promised. Anything written against 0.1.3
should still work, and [the changelog](https://github.com/roja/system/blob/HEAD/CHANGELOG.md) lists every place an answer changed.

## Status

Supported: Ruby 3.1 and later, on Linux, macOS and Windows, on MRI.

1.0.0 is the version this tree builds.

Usable. CI checks every answer against the platform's own tools on all three, weekly as well as on every push.
