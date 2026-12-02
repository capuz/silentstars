---
repo: "wernerglinka/metalsmith-prism"
name: "metalsmith-prism"
description: "Syntax highlighting for Metalsmith HTML templates using Prism.js"
readmeQualityOk: true
url: "https://github.com/wernerglinka/metalsmith-prism"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [95]
stars: 21
forks: 19
openIssues: 0
closedIssues: 10
watchers: 26
contributors: 16
recentReleases: 0
createdAt: "2015-02-20T23:54:12Z"
lastCommitAt: "2026-12-01T23:55:36Z"
lastReleaseAt: "2016-09-22T13:12:10Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "community_watch", "fork_magnet"]
healthScore: 70
undervaluedScore: 41
maintainers: ["wernerglinka", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/093dc59b607130c74b91f760db29bed1a8de379e45e0559b725e22a3fa229f64/wernerglinka/metalsmith-prism"
---

# metalsmith-prism

A Metalsmith plugin that **adds Prism specific HTML markup** to code sections for syntax coloring.

This package is **ESM-only** and requires Node >= 22. CommonJS projects on Node 22.12 or newer can still load it, because Node can load ES modules from CommonJS there; the plugin is the `default` property of the loaded module.

While this plugin adds all the required Prism HTML markup, **prism.css** must be included on the page to provide the syntax coloring. The plugin:

- Automatically handles language dependencies
- Supports HTML entity decoding
- Can add line numbers
- Works seamlessly with Markdown code blocks
- Supports all Prism.js languages

## Requirements

- Node `>= 22.0.0`
- Metalsmith `>= v2.6.0`

## Quick Start

1. Install the plugin
2. Add Prism CSS to your page
3. Add language classes to your code blocks
4. Configure the plugin in your Metalsmith build

Example using all features:

```javascript
metalsmith(import.meta.dirname).use(
  prism({
    decode: true, // Decode HTML entities
    lineNumbers: true, // Show line numbers
    preLoad: ['java'] // Pre-load language dependencies
  })
);
```

## Installation

NPM:
