---
repo: "lucash-org/lucash"
name: "lucash"
description: "A regular old bash shell with modern gradual typing"
readmeQualityOk: true
url: "https://github.com/lucash-org/lucash"
homepage: "https://lucash.org"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
stars: 10
forks: 1
openIssues: 0
closedIssues: 0
watchers: 4
contributors: 66
recentReleases: 10
createdAt: "2008-05-12T17:41:10Z"
lastCommitAt: "2026-12-29T00:12:55Z"
lastReleaseAt: "2026-12-25T06:20:56Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "release_machine"]
healthScore: 87
undervaluedScore: 74
maintainers: ["cardmagic"]
openGraphImageUrl: "https://opengraph.githubassets.com/c1b7dc4c11567bda3ebe719a465ee11fc0ed1e419e4b3cd57c8a27fe42151411/lucash-org/lucash"
---

# Lucash: Gradual typing for Bash

A Bash script can fail in production because a variable was left unquoted, a function got the wrong number of arguments, or a port was the word `http` instead of a number. An agent can write a script that you want checked before the first line runs. Lucash is a Bash shell with gradual typing: start with a Bash script, check it, then add types one function at a time.

`lsc` checks scripts before they run. You can start without changing shells: `lsc --audit script.sh` reads an existing Bash script and does not execute it. After you add types, `lsc` reports a bad number or a wrong argument count. At runtime, the Lucash shell checks values that come from user input and command output. For typed functions, `lsc --verify` uses Z3 to prove supported contracts or show a counterexample. It does not prove arbitrary Bash scripts.

[Try it in your browser](https://play.lucash.org/) · [Get started](https://lucash.org/docs/getting-started/) · [Documentation](https://lucash.org/docs/)
