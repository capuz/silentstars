---
repo: "tmgldn/media-query-parser"
name: "media-query-parser"
description: "@ media (768px <= width) { /* parse any CSS media query */ }"
readmeQualityOk: true
url: "https://github.com/tmgldn/media-query-parser"
homepage: "https://tmgldn.github.io/media-query-parser/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
topics: ["media", "media-queries", "parser", "query", "typescript"]
stars: 10
forks: 1
openIssues: 0
closedIssues: 6
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2021-04-05T19:15:04Z"
lastCommitAt: "2026-12-26T10:30:02Z"
lastReleaseAt: "2023-08-08T10:39:41Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 99
undervaluedScore: 66
maintainers: ["tmgldn"]
openGraphImageUrl: "https://opengraph.githubassets.com/f276d4b821bce14cee2fb96d5d9e21b0e00f08465cb657e190b5d4c7a10c6a30/tmgldn/media-query-parser"
---

# media-query-parser

   
 

- **Create a JS object from a CSS media query list**
- **Create a CSS media query list from a JS object**
- **Returns a ParserError for invalid CSS media queries**
- **Spec-compliant** - https://www.w3.org/TR/mediaqueries-5/
  - **All valid queries parsed
    e.g. `(100px < width < 200px)`**
- **Zero-dependencies**
- **Well tested** - every line and branch
- **TypeScript friendly**

[Try it!](https://tmgldn.github.io/media-query-parser/playground/)

## Why?

Other CSS parsers (e.g. css-tree and postcss) do not support all media query syntax out of the box.

Further, the only other media query parser that I'm aware of is `postcss-media-query-parser` - which
is specific to postcss and doesn't parse newer syntax like range expressions (i.e.
`(width >= 768px)`).

This package is a spec-compliant media query parser that can be used in Node/Deno/etc, or on the
client that precisely matches the spec right down to the quirks.

Examples of awkward media queries that this library can parse:
