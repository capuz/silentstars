---
repo: "Borewit/tokenizer-http"
name: "tokenizer-http"
description: "Fetch HTTP streamed chunks using RFC-7233 range requests"
readmeQualityOk: true
url: "https://github.com/Borewit/tokenizer-http"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
stars: 8
forks: 3
openIssues: 0
closedIssues: 10
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2018-10-02T18:45:27Z"
lastCommitAt: "2026-12-27T15:43:58Z"
lastReleaseAt: "2020-01-26T12:45:27Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "funded"]
healthScore: 99
undervaluedScore: 82
maintainers: ["Borewit", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/2b2bb8f5b6b423dbe2a730a17b26c62f0df3540dcba865eb1f6947f797a0e7bc/Borewit/tokenizer-http"
fundingLinks: ["GITHUB:https://github.com/Borewit", "BUY_ME_A_COFFEE:https://buymeacoffee.com/borewit"]
---

# @tokenizer/http

Specialized [strtok3 tokenizer](https://github.com/Borewit/strtok3#tokenizer) for HTTP(S) [RFC-7233](https://tools.ietf.org/html/rfc7233#section-2.3) [range request](https://developer.mozilla.org/en-US/docs/Web/HTTP/Range_requests) transfer.

The [range request](https://developer.mozilla.org/en-US/docs/Web/HTTP/Range_requests) will ensure only the data is downloaded, which is actually being read, and data [ignored](https://github.com/Borewit/strtok3#method-tokenizerignore) will not be downloaded.

The range request mechanism is derived from [@tokenizer/range](https://github.com/Borewit/tokenizer-range).

## Installation

Install using [npm](https://www.npmjs.com/get-npm):
```shell script
npm install @tokenizer/http
```

or using [yarn](https://yarnpkg.com/):
```shell script
yarn add @tokenizer/http
```

## Usage

### Configuration options

`makeTokenizer(url, tokenizerConfig, httpClientConfig)`

Returns a random-access tokenizer: the read position can be changed with `setPosition()`.
