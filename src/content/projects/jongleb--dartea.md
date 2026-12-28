---
repo: "jongleb/dartea"
name: "dartea"
description: "A compiler for the Elm language, written in OCaml. Modern JavaScript output, no virtual DOM diff."
readmeQualityOk: true
url: "https://github.com/jongleb/dartea"
homepage: "https://jongleb.github.io/dartea/"
language: "OCaml"
languages: ["OCaml", "JavaScript"]
languagePcts: [63, 21]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 7
createdAt: "2023-11-05T11:49:55Z"
lastCommitAt: "2026-12-28T07:30:37Z"
lastReleaseAt: "2026-12-27T23:43:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 86
undervaluedScore: 77
maintainers: ["jongleb"]
openGraphImageUrl: "https://opengraph.githubassets.com/3cc33c2d74cc5934f89a246460f70f469a415d9314a039554f1c9fc24808449e/jongleb/dartea"
---

# dartea

A compiler for the Elm language, written in OCaml. It takes the Elm you already write and produces small, fast, modern JavaScript.

- **The same Elm.** Same syntax, types, architecture and friendly error messages.
- **Modern output.** ES modules, `const`, arrow functions, `async` and `fetch`. Code your program never reaches is left out.
- **No virtual DOM diff.** The compiler sees the shape of every `view`, so an update writes only the values that changed.

## Quick start

```sh
npm install --save-dev @dartea/cli
npx dartea init
npx dartea make src/Main.elm --output index.html
```

Open `index.html` in a browser. Binaries are published for macOS and for Linux with glibc, on x64 and arm64.

`--output` decides what you get:

| Output | Result |
| --- | --- |
| `index.html` | A page with the script inside |
| `app.js` | A script, started with `Dartea.Main.init` |
| a folder | One `.mjs` file per Elm module |

Add `--minify` to a page or a script for production. All commands are in the [reference](https://jongleb.github.io/dartea/reference/cli/).
