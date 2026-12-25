---
repo: "markup-carve/carve-js"
name: "carve-js"
description: "Reference TypeScript implementation of Carve - a lightweight markup language for documents and the web."
readmeQualityOk: true
url: "https://github.com/markup-carve/carve-js"
homepage: "https://markup-carve.github.io/carve/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
topics: ["carve", "markup", "parser", "typescript"]
stars: 6
forks: 1
openIssues: 1
closedIssues: 2137
watchers: 1
contributors: 2
recentReleases: 2
createdAt: "2026-05-13T18:34:45Z"
lastCommitAt: "2026-12-25T09:58:18Z"
lastReleaseAt: "2026-09-29T23:56:48Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 70
maintainers: ["dereuromark"]
openGraphImageUrl: "https://opengraph.githubassets.com/d1ba5793847ce6355c4eecc1b030e42a2a41df76bd4267b73e88961a16c23479/markup-carve/carve-js"
---

# carve-js

carve-js is the Carve 0.2 reference engine for TypeScript and JavaScript applications and command line users. It parses, renders, formats, and lints Carve; see the [Carve documentation](https://markup-carve.github.io/carve/) for the language.

## Install

```sh
npm install @markup-carve/carve
```

Node.js 20 or later is required in Node environments.

## Usage

```ts
import { format, lint, parse, render } from '@markup-carve/carve'

const html = render('= Hello /Carve/')
const document = parse('= Hello /Carve/')
const source = format('=  Hello /Carve/')
const diagnostics = lint('See [x][nope].')
const localized = lint('= Alpha\n\nSee [a](#alpha).', { headingIds: 'lower' })
```

## Semantic Git diffs and merges with carve-js

With the carve-js executable on your PATH, run `carve git --help` to check availability. Add this line to the repository's `.gitattributes` (or to `.git/info/attributes` for a private setup).

```gitattributes
*.crv diff=carve merge=carve
```

Run these commands once in each clone. Installing Carve or committing attributes alone does not configure Git to run a program.
