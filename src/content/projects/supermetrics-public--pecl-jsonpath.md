---
repo: "supermetrics-public/pecl-jsonpath"
name: "pecl-jsonpath"
description: "PHP extension for JSONPath"
readmeQualityOk: true
url: "https://github.com/supermetrics-public/pecl-jsonpath"
language: "PHP"
languages: ["PHP", "C"]
languagePcts: [75, 23]
topics: ["php", "php-extension", "jsonpath", "json", "json-parser", "json-filter"]
stars: 28
forks: 4
openIssues: 1
closedIssues: 34
watchers: 6
contributors: 8
recentReleases: 0
createdAt: "2021-03-20T14:33:10Z"
lastCommitAt: "2026-12-28T14:29:36Z"
lastReleaseAt: "2023-12-19T09:14:28Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 90
undervaluedScore: 59
maintainers: ["crocodele", "dchonch", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/a7dc5710634ff5c197459099c7ae9ac9c1d16fe53a79a05b58d2d5c574b58eb2/supermetrics-public/pecl-jsonpath"
discussionCount: 2
---

# JsonPath-PHP - extension for PHP 8.3+

JSONPath is a language for querying and extracting data from JSON, similar to XPath for XML.

This PHP extension for JSONPath is inspired by [Stefan Goessner's original implementation](https://goessner.net/articles/JsonPath/) 
and is intended to be a fast(er) replacement for JSONPath libraries written in PHP.

## Intended audience

This extension is ideal for projects that depend heavily on JSONPath and could benefit from a native C implementation. Other 
JSONPath implementations often rely on `eval()` and regular expressions, while JsonPath-PHP is a more efficient lexer/parser.
Extracting the data in C rather than in PHP results in great performance. In fact, JsonPath-PHP is often faster than manually 
traversing the array in PHP and picking the matching element(s).
