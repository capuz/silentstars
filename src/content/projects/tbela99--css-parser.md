---
repo: "tbela99/css-parser"
name: "css-parser"
description: "CSS parser, transformer, minifier and validator for node, deno, bun and the browser"
readmeQualityOk: true
url: "https://github.com/tbela99/css-parser"
homepage: "https://tbela99.github.io/css-parser/docs"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["ast", "browser", "compiler", "css", "css-parser", "nested", "nesting", "node", "parser", "css-compiler"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 97
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2023-04-12T13:43:44Z"
lastCommitAt: "2026-12-27T16:43:46Z"
lastReleaseAt: "2023-08-17T04:24:01Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 100
undervaluedScore: 86
maintainers: ["tbela99", "ImgBotApp"]
openGraphImageUrl: "https://opengraph.githubassets.com/8dd32a035f72de87272b0c57b81f95be7937607c864c38e7087ecd3c99532598/tbela99/css-parser"
---

# css-parser

A high-performance CSS parser, validator, minifier and transformer for Node.js, Bun, Deno and the browser, with no
runtime dependencies. Every stylesheet is parsed into a typed AST, a reliable base for transformations, plugins and analysis.

## Why css-parser

- **Smaller output**: on the 12 stylesheets of the
  [benchmark](https://tbela99.github.io/css-parser/benchmark/index.html), the output is 11.3% smaller than
  lightningcss and 15.4% smaller than esbuild.
- **As fast as lightningcss when speed matters**: in `fastMode`, the native build processes the benchmark in 58.6 ms,
  lightningcss in 57.0 ms and esbuild in 113.8 ms. Its output is 4.2% smaller than lightningcss.
- **Complete color support**: CSS Color 4 and 5 (`oklch()`, `lab()`, `color()`, `color-mix()`, relative
  colors, `light-dark()`), and the HDR colors of CSS Color HDR 1, converted without loss and lowered with a
  fallback.
