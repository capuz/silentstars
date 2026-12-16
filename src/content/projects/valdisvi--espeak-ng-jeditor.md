---
repo: "valdisvi/espeak-ng-jeditor"
name: "espeak-ng-jeditor"
description: "eSpeak NG Java Editor"
readmeQualityOk: true
url: "https://github.com/valdisvi/espeak-ng-jeditor"
language: "Java"
languages: ["Java"]
languagePcts: [81]
stars: 10
forks: 7
openIssues: 0
closedIssues: 0
watchers: 4
contributors: 22
recentReleases: 0
createdAt: "2017-03-01T19:05:23Z"
lastCommitAt: "2026-12-16T14:36:55Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "fork_magnet"]
healthScore: 84
undervaluedScore: 54
maintainers: ["valdisvi"]
openGraphImageUrl: "https://opengraph.githubassets.com/7f1f8bdf0a89d59c2aa7dd70fa6856a144c9d2d0539770266014f4a7b324d327/valdisvi/espeak-ng-jeditor"
---

# eSpeak NG Java Editor
__This is an eSpeakNG Editor rewritten in Java.__

* [Building](#building)
  * [espeak-ng](#espeak-ng)
  * [espeak-ng-jeditor](#espeak-ng-jeditor)
* [Running](#running)
* [Documentation](#documentation)
* [Licence](#licence)
* [TODOs](#todos)

This editor is not production ready yet!
For latest development news look at [commits](https://github.com/valdisvi/espeak-ng-jeditor/commits/master).
For production purposes you can use older snapshot of [espeak-ng-editor](https://github.com/valdisvi/espeak-ng-espeakedit)!

## Building

### Building espeak-ng (optional)

_There library built in this project already, which is located in [lib](https://github.com/valdisvi/espeak-ng-jeditor/blob/HEAD/../../tree/master/lib) folder.
Following is description how to build library from eSpeakNG source files:_

_eSpeakNG Java Editor relies on libraries of eSpeakNG, which have to be recompiled with custom settings._
Clone [eSpeakNG](https://github.com/espeak-ng/espeak-ng/) project and [solve dependencies](https://github.com/espeak-ng/espeak-ng/#dependencies):

(To be sure) install additional packages:
