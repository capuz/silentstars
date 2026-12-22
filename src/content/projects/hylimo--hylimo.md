---
repo: "hylimo/hylimo"
name: "hylimo"
description: "A framework for hybrid diagram modeling. Currently supports UML class, component, activity, use case, and sequence diagrams"
readmeQualityOk: true
url: "https://github.com/hylimo/hylimo"
homepage: "https://hylimo.github.io"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
stars: 24
forks: 4
openIssues: 6
closedIssues: 50
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2022-11-02T20:14:24Z"
lastCommitAt: "2026-12-22T12:40:36Z"
lastReleaseAt: "2026-08-27T00:27:20Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 87
undervaluedScore: 42
maintainers: ["nk-coding"]
openGraphImageUrl: "https://opengraph.githubassets.com/3c4b70a8fb87ecbb38e7ec76da6f6e5d1fb9b2f3f910cef73ff1e31b7562f274/hylimo/hylimo"
---

# HyLiMo

HyLiMo is a textual DSL and hybrid editor for efficient modular diagramming.
A deployed web-based version of our editor and documentation can be found at https://hylimo.github.io

## Important features

- hybrid graphical-textual approach
- live-synced editing
- graphical edits manipulate the textual definition
- textual DSL for defining diagrams
- programming language features, including custom functions and control-flow constructs
- styling
- theming
- modular approach, with initial support for UML class diagrams

## Example diagram

```
classDiagram {
    class("Movie")

    class("Actor") layout {
        pos = rpos(Movie, 600, 0)
    }

    Actor -- Movie with {
        over = start(Position.Left).line(end(Position.Right))
    }
}
```

## Gettings started

Setup the project:

```sh
npm install
```

Builing all modules:

```sh
npm run build
```

Depolying the web-based editor:

```
cd website
npm run dev
```

This deploys the website at http://localhost:5173

The [developer documentation](https://hylimo.github.io/docs/dev/overview) explains how the repository is organized, how HyLiMo works internally, and how to deploy the website of a fork.
