---
repo: "mistakster/postcss-pipeline-webpack-plugin"
name: "postcss-pipeline-webpack-plugin"
description: "A webpack plugin to process generated assets with PostCSS pipeline"
readmeQualityOk: true
url: "https://github.com/mistakster/postcss-pipeline-webpack-plugin"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["postcss", "webpack-plugin", "webpack", "webpack4", "csso", "optimization", "postcss-pipeline"]
stars: 49
forks: 4
openIssues: 0
closedIssues: 26
watchers: 2
contributors: 5
recentReleases: 0
createdAt: "2016-12-07T05:19:42Z"
lastCommitAt: "2026-12-26T10:31:20Z"
lastReleaseAt: "2021-01-04T10:51:36Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 100
undervaluedScore: 32
maintainers: ["mistakster"]
openGraphImageUrl: "https://opengraph.githubassets.com/e22a1073e78eac0b1c69fe169d41949406047393a8bcff546d1d8bccc20059f5/mistakster/postcss-pipeline-webpack-plugin"
---

# postcss-pipeline-webpack-plugin

A [webpack] plugin to process generated assets with [PostCSS] pipeline.

## Preface

Webpack loaders are pretty cool but limited to process and generate only one file at a time.
If you are extracting critical CSS or media queries into separate files,
you are no longer able to process these files. This plugin was made to solve this problem.

## Install

```
npm install --save postcss-pipeline-webpack-plugin
```

## Compatibility

It requires webpack 5.x to work.

For webpack 4.x use [postcss-pipeline-webpack-plugin@5] package.

For webpack 3.x use [postcss-pipeline-webpack-plugin@3] package.

The plugin is compatible with PostCSS 6.x, 7.x and 8.x branches.
