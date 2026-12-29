---
repo: "shnewto/ashpaper"
name: "ashpaper"
description: "Rust Inpterpreter for Esopo language AshPaper conceived by William Hicks"
readmeQualityOk: true
url: "https://github.com/shnewto/ashpaper"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["esopo", "esolang", "esoteric-language", "esoteric-programming-language", "interpreter", "esoteric-interpreter", "poetry", "rust", "rust-lang", "rust-library"]
stars: 15
forks: 5
openIssues: 6
closedIssues: 6
watchers: 1
contributors: 6
recentReleases: 0
createdAt: "2019-04-04T04:33:36Z"
lastCommitAt: "2026-12-29T13:41:40Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "legacy_hero"]
healthScore: 89
undervaluedScore: 45
maintainers: ["shnewto", "Eljees", "daoyyy7777"]
openGraphImageUrl: "https://opengraph.githubassets.com/ee211e313dc9a49782d86324ee8edfc42d25c7f8abfb53ca99fe5c7e90ad45b6/shnewto/ashpaper"
---

# AshPaper
An inpterpreter for the Esopo language AshPaper conceived by [William Hicks](https://github.com/wphicks). You can read about it and the Esopo project in Willian Hick's own words [here](https://wphicks.github.io/esopo/). Daniel Temkin also wrote about it on esoteric.codes, you can read that [here](https://esoteric.codes/blog/esopo-turing-complete-poetry). And of course the spec! Checkout that out [here](https://github.com/wphicks/Esopo/blob/master/AshPaper/informal_specs.txt).

## How it works

Poetry is your program.

You have two registers at your disposal, r0 and r1 which store signed integers (`i64`).
You also have an stack which can store signed integers (bounds are only that of `Vec<i64>`).
