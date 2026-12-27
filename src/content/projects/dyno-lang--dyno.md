---
repo: "dyno-lang/dyno"
name: "dyno"
description: "A programming language for robots. Catches dangerous mistakes before a motor turns."
readmeQualityOk: true
url: "https://github.com/dyno-lang/dyno"
homepage: "https://dyno-lang.org"
language: "Rust"
languages: ["Rust"]
languagePcts: [57]
topics: ["compiler", "embedded", "programming-language", "robotics", "units-of-measure"]
stars: 175
forks: 89
openIssues: 8
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 6
createdAt: "2026-12-24T13:57:27Z"
lastCommitAt: "2026-12-27T10:36:20Z"
lastReleaseAt: "2026-12-27T06:37:02Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "release_machine", "fork_magnet"]
healthScore: 72
undervaluedScore: 32
maintainers: ["nothingcanstopp"]
openGraphImageUrl: "https://opengraph.githubassets.com/245dcbabedbd8c36754f1a9a3543e4ed9eb1383d2cfd3bf7b32ccd1c603f4ffb/dyno-lang/dyno"
discussionCount: 1
---

# Dyno

A programming language for robots.

A bug in a normal program prints the wrong thing. A bug in a robot breaks the
robot, or hurts someone. Dyno is made to catch those bugs while you're still at
your desk, before a motor turns.

If you tell an arm to turn 400 degrees, most languages will happily do it. To
them it's just a number. Dyno knows it's an angle, knows how far your arm can
go, and refuses to build the program.

```
type Elbow = -90deg..=90deg

fn turn(angle: Elbow) { ... }

turn(45deg)        // fine
turn(400deg)       // error: 400deg is outside `Elbow`
turn(5m)           // error: expected `Elbow`, found `m`
let x = 5m + 3s    // error: left is in `m`, right is in `s`
```

Robots are the reason it exists, but you can write ordinary programs in it too.
It turns your code into C and lets the C compiler do the rest. There's no garbage
collector.

This is very early. Things will break and change.

## Try it

You need a C compiler: `cc` on macOS and Linux, and `gcc` from MinGW-w64 on
Windows. You don't need Rust. On an Apple Silicon Mac:
