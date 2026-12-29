---
repo: "vjeux/stlaplus"
name: "stlaplus"
description: "sTLA+: a faster, drop-in replacement for the TLA+ tools, without Java"
readmeQualityOk: true
url: "https://github.com/vjeux/stlaplus"
homepage: "https://vjeux.github.io/stlaplus/"
language: "Java"
languages: ["Java"]
languagePcts: [69]
stars: 27
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-23T06:07:03Z"
lastCommitAt: "2026-12-29T17:33:18Z"
lastReleaseAt: "2026-12-28T01:31:21Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 70
undervaluedScore: 46
maintainers: ["vjeux"]
openGraphImageUrl: "https://opengraph.githubassets.com/f3335fff81b177875ac843e1d936afa80876f8c65f0b660e7d59700a95175939/vjeux/stlaplus"
---

# sTLA+

The [TLA+ tools](https://github.com/tlaplus/tlaplus) as one native program, without Java: the model checker TLC, the parser SANY, the PlusCal translator, TLATeX and the others. Every Java file of theirs is ported to [Blood](https://blood-lang.org/) line by line. On top of that, TLC turns your specification into machine code while it runs.

- **The same answers as TLC.** Messages, traces, numbers of states and exit codes are compared with TLC in Java, on tens of thousands of specifications for each version. What is known to differ stands on the page of each [release](https://github.com/vjeux/stlaplus/releases).
- **Faster.** On 1,336 models of 60 projects that companies and foundations have published, TLC takes 18,420 seconds and sTLA+ 457, both with one worker on the same machine. [More about speed](#speed)
- **In place of Java.** Your scripts and the TLA+ extension for VS Code run with it as they are. [How](#in-place-of-java)

**Try it in your browser:** <https://vjeux.github.io/stlaplus/check/>

## Install

It is one file, and you do not need Java. For a **Mac** with Apple Silicon and macOS 15 or newer:
