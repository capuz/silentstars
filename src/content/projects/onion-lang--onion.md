---
repo: "onion-lang/onion"
name: "onion"
description: "Onion - Scripts that grow into programs: a statically typed language for the JVM"
readmeQualityOk: true
url: "https://github.com/onion-lang/onion"
homepage: "http://github.com/kmizu/onion"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [30]
stars: 35
forks: 4
openIssues: 6
closedIssues: 1036
watchers: 2
contributors: 7
recentReleases: 0
createdAt: "2010-04-11T23:55:14Z"
lastCommitAt: "2026-12-26T12:01:13Z"
lastReleaseAt: "2026-06-11T10:33:45Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 100
undervaluedScore: 61
maintainers: ["claude", "kmizu"]
openGraphImageUrl: "https://opengraph.githubassets.com/a18124a969d211659afb426437b75f683078425388c6616eaa2a92c81c1f06dc/onion-lang/onion"
---

## Onion — Scripts that grow into programs. [](https://github.com/onion-lang/onion/actions)

Onion is a statically typed language that runs on the JVM and calls Java directly.
Start with a few lines and one command. Keep the same file as it becomes a tool, a web
service and a jar.

**1. A script.** No class, no project, no build step. It is type-checked before it runs.

```scala onion
// todo.on: list the TODOs under this directory
foreach f in Files::glob(".", "**/*.on") {
  foreach line in file(f).lines() {
    if line.trim().startsWith("// TODO") { println("#{f}: #{line.trim()}") }
  }
}
```

```console
$ onion todo.on
lib/util.on: // TODO: handle errors
```

**2. A command-line tool.** Name the data with a record and give `main` typed parameters.
The flags and `--help` come from its signature.
