---
repo: "mck89/peast"
name: "peast"
description: "JavaScript parser written in PHP that generates AST from your code according to ECMAScript specification"
readmeQualityOk: true
url: "https://github.com/mck89/peast"
language: "PHP"
languages: ["PHP"]
languagePcts: [97]
topics: ["php", "javascript", "ecmascript", "ast-generation", "tokenizer", "parser", "syntax-tree", "traverse", "validator", "parsing"]
stars: 194
forks: 32
openIssues: 1
closedIssues: 59
watchers: 9
contributors: 18
recentReleases: 0
createdAt: "2016-07-17T09:50:42Z"
lastCommitAt: "2026-12-26T10:23:53Z"
lastReleaseAt: "2018-11-06T14:33:06Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 97
undervaluedScore: 42
maintainers: ["mck89"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/63525026/855c1c68-0e93-4102-b7b7-5b2d92bc85d8"
---

Peast
==========

**Peast** _(PHP ECMAScript Abstract Syntax Tree)_ is a PHP 5.4+ library that parses JavaScript code, according to [ECMAScript specification](http://www.ecma-international.org/publications/standards/Ecma-262.htm), and generates an abstract syntax tree following the [ESTree standard](https://github.com/estree/estree).

Version 2
==========
Version 2 is neither a refactoring nor a rewrite of the library compared to version 1, but the amount of code that has been modified made it necessary to release a new major version.

**More than 100 bugs** have been fixed and execution times have been reduced, on average, as follows:

| Operation  | Time |
|------------|------|
| Parsing    | -15% |
| Traversing | -50% |
| Rendering  | -15% |
| Querying   | -75% |

Compatibility with PHP versions is unchanged: Peast still supports PHP 5.4+.

Some **breaking changes** have been introduced: you can find them in the [changelog](https://github.com/mck89/peast/blob/HEAD/doc/changelog.md). In general, if you use the library only to validate code or to render it in compact form, you should not notice any difference.
