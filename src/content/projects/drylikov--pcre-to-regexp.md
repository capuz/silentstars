---
repo: "drylikov/pcre-to-regexp"
name: "pcre-to-regexp"
description: "Converts PCRE regexp strings to JavaScript RegExp instances. Zero-dependency TypeScript library with a typed API and full test coverage."
readmeQualityOk: true
url: "https://github.com/drylikov/pcre-to-regexp"
language: "JavaScript"
languages: ["JavaScript", "TypeScript"]
languagePcts: [62, 38]
topics: ["developer-tools", "javascript", "parser", "pcre", "regex", "regexp", "string-manipulation", "typescript", "zero-dependency", "regex-converter"]
stars: 5
forks: 5
openIssues: 4
closedIssues: 2
watchers: 5
contributors: 2
recentReleases: 0
createdAt: "2026-12-21T16:49:02Z"
lastCommitAt: "2026-12-27T16:45:18Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 86
undervaluedScore: 55
maintainers: ["drylikov"]
openGraphImageUrl: "https://opengraph.githubassets.com/8360bfe248313b606fe5825c0793c197c5dca1eed2e9a6556786ad259268cb53/drylikov/pcre-to-regexp"
discussionCount: 1
---

# PCRE to regexp

==============
### Converts PCRE regexp strings to JavaScript RegExp instances

Creates a JavaScript `RegExp` instance from a PCRE regexp string.
Not currently feature-complete, but works enough for my needs. Send
pull requests for additional functionality!

Works with Node.js and in the browser via a CommonJS bundler like browserify.

Installation
------------

``` bash
$ npm install pcre-to-regexp
```

Example
-------

Use code like this if you would like to transfer the "named captures" to the
`match` object:

``` js
// example of copying the named captures as keys on the `match` object
for (var i = 0; i < keys.length; i++) {
  if ('string' === typeof keys[i]) {
    match[keys[i]] = match[i + 1];
  }
}

console.log(match.username);
// 'drylikov'

console.log(match.id);
// '481604870626349056'
```

API
---

### PCRE(String pattern[, Array keys]) → RegExp

Returns a JavaScript RegExp instance from the given PCRE-compatible string.
Flags may be passed in after the final delimiter in the `format` string.
