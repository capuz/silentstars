---
repo: "wernerglinka/metalsmith-markdown-partials"
name: "metalsmith-markdown-partials"
description: "A Metalsmith plugin that enables the use of Markdown partials."
readmeQualityOk: true
url: "https://github.com/wernerglinka/metalsmith-markdown-partials"
homepage: "https://github.com/wernerglinka/metalsmith-markdown-partials"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [82]
topics: ["metalsmith-plugin", "markdown", "markdown-partials"]
stars: 7
forks: 1
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2017-10-18T21:25:44Z"
lastCommitAt: "2026-12-01T23:55:24Z"
lastReleaseAt: "2026-07-21T16:42:12Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 55
undervaluedScore: 49
maintainers: ["wernerglinka", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/f25e87d96a9422997d5313af92350fcd24c8b97e703c00e1e8a64bf3ddc3832c/wernerglinka/metalsmith-markdown-partials"
---

# metalsmith-markdown-partials

A Metalsmith plugin that enables the use of Markdown partials.

Markdown fragments are inserted into the contents of a page markdown file by replacing an include marker with markdown partials. This allows for modular markdown and promotes reuse of content.

## Features

- Inserts reusable markdown partials into page markdown by replacing include markers
- **ESM-only**, requires Node >= 22. CommonJS projects on Node 22.12 or newer can still load it; the plugin is the `default` property of the loaded module.

## Installation

```js
$ npm install --save metalsmith-markdown-partials
```

This package is ESM-only and requires Node >= 22. CommonJS projects on Node 22.12 or newer can still load it, because Node can load ES modules from CommonJS there; the plugin is the `default` property of the loaded module.

## Usage

```js
import mdPartials from 'metalsmith-markdown-partials';

metalsmith.use(
  mdPartials({
    libraryPath: './markdown-partials/',
    fileSuffix: '.md.njk'
  })
);
```

## Options

**libraryPath**
