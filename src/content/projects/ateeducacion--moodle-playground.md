---
repo: "ateeducacion/moodle-playground"
name: "moodle-playground"
description: "Run Moodle in the browser via WebAssembly PHP"
readmeQualityOk: true
url: "https://github.com/ateeducacion/moodle-playground"
homepage: "http://ateeducacion.github.io/moodle-playground/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [90]
topics: ["emscripten", "moodle", "playground", "wasm", "webassembly"]
stars: 17
forks: 11
openIssues: 3
closedIssues: 112
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2026-03-09T22:58:44Z"
lastCommitAt: "2026-12-29T08:03:27Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 98
undervaluedScore: 67
maintainers: ["erseco", "dependabot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1177313718/00d760ff-5218-4d39-b4c7-20ed94a44e9f"
---

# Moodle Playground

[Live demo](https://moodle-playground.com/) · [Documentation](https://moodle-playground.com/docs/) · [Blueprints](https://moodle-playground.com/docs/blueprints/reference/)

> Run a full Moodle site in the browser — no server required.

Moodle Playground runs [Moodle™](https://moodle.org) entirely in the browser using WebAssembly, powered by [WordPress Playground](https://github.com/WordPress/wordpress-playground)'s `@php-wasm/web` runtime. New instances start from a pre-built SQLite snapshot. Mutable data is journaled to IndexedDB per scope and can survive reloads; closing a tab does not guarantee deletion. Runtime code edits outside declared blueprint files are still volatile. Moodle executes locally, while runtime assets and blueprint resources are downloaded as needed.

## Getting Started

### Try it online

Open the [live demo](https://moodle-playground.com/) — no install needed.

### Run it locally

```bash
git clone https://github.com/ateeducacion/moodle-playground.git
cd moodle-playground
make up
```

Then open <http://localhost:8080>.
