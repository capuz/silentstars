---
repo: "mliebelt/pgn-tools"
name: "pgn-tools"
description: "Collection of useful functions / commands that combine different functions from pgn-parser, pgn-reader, pgn-writer."
readmeQualityOk: true
url: "https://github.com/mliebelt/pgn-tools"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
stars: 9
forks: 1
openIssues: 7
closedIssues: 13
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2023-11-19T10:33:16Z"
lastCommitAt: "2026-12-29T08:06:15Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 92
undervaluedScore: 69
maintainers: ["mliebelt", "dependabot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/4a42c922e7e1055c6e4171822df5ce9ebc7989adb23b603b98994cd458e571ed/mliebelt/pgn-tools"
---

# PGN Tools

Collection of useful functions / commands that combine different functions from pgn-parser, pgn-reader, pgn-writer.

## Goals

I have developed over years many different tools in the context of PGN, but combining them is not always easy. I don't want to have additional dependencies, so I want to have a collection of small functions that can be used in different projects.

So the pgn-tools will do the following:

* Provide Javascript/Typescript functions that can be used in any project.
* Provide a command line tool that can be used in any shell.
* Provide useful subcommands with different options per subcommand.
* Have an understandable API with good naming. Each part of functionality should go into different files, where each file includes sufficient information what to expect here.

To allow that, we have to define for which parts we use which words.
