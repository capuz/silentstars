---
repo: "leuchte/bulma-autocomplete"
name: "bulma-autocomplete"
description: "Sublime Text autocomplete plugin for the Bulma CSS Framework"
readmeQualityOk: true
url: "https://github.com/leuchte/bulma-autocomplete"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 10
forks: 0
openIssues: 2
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 1
createdAt: "2016-12-27T05:56:22Z"
lastCommitAt: "2026-12-11T19:52:49Z"
lastReleaseAt: "2026-12-11T19:57:59Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 70
undervaluedScore: 26
maintainers: ["leuchte"]
openGraphImageUrl: "https://opengraph.githubassets.com/6faf7667ddfd90454bfdefc692c6d27f11d5b0205d39c08fc27f9f01f93a2df6/leuchte/bulma-autocomplete"
---

# Bulma Autocomplete for Sublime Text

Class-name autocomplete for the [Bulma](https://bulma.io) CSS framework in
**Sublime Text 4** (build 4050+).

Type inside a `class` attribute and get all Bulma classes, e.g. `is-pri` →
`is-primary`, `has-text-…`, `columns`, `fixed-grid`, `m-3`, `is-flex-direction-column` …

- Works in HTML, Vue, Twig, Blade, PHP templates, JSX/TSX
- Also recognises `className`, `:class`, `v-bind:class`, `[class]`, `[ngClass]`
- Scopes and attribute names are configurable (see below)

## Installation

**Package Control:** `Package Control: Install Package` → `Bulma Autocomplete`

**Manual:** clone into your `Packages` folder (`Preferences → Browse Packages…`):

```sh
git clone https://github.com/leuchte/bulma-autocomplete "Bulma Autocomplete"
```

## Settings

Create `Bulma Autocomplete.sublime-settings` in your `User` folder to override the defaults:

```json
{
    "selector": "text.html, source.jsx",
    "attributes": ["class", "className"]
}
```
