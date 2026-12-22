---
repo: "staabm/phpstan-todo-by"
name: "phpstan-todo-by"
description: "Todo comments with expiration"
readmeQualityOk: true
url: "https://github.com/staabm/phpstan-todo-by"
homepage: "https://staabm.github.io/2023/12/17/phpstan-todo-by-published.html"
language: "PHP"
languages: ["PHP"]
languagePcts: [98]
topics: ["comment", "expiration", "extension", "phpstan"]
stars: 208
forks: 11
openIssues: 11
closedIssues: 31
watchers: 4
contributors: 9
recentReleases: 0
createdAt: "2023-12-14T14:04:19Z"
lastCommitAt: "2026-12-22T12:55:18Z"
lastReleaseAt: "2023-12-19T08:32:17Z"
status: "thriving"
tags: ["needs_contributors", "funded"]
healthScore: 73
undervaluedScore: 27
maintainers: ["staabm", "dependabot[bot]", "mlutonsky"]
openGraphImageUrl: "https://opengraph.githubassets.com/de6184a8b5800c9605f9602db4240ad5bf97467a2476af8e24e3d0e5db45ef3b/staabm/phpstan-todo-by"
fundingLinks: ["GITHUB:https://github.com/staabm"]
---

# phpstan-todo-by: comments with expiration

PHPStan extension to check for `TODO/FIXME/XXX` comments with expiration.
Inspired by [parker-codes/todo-by](https://github.com/parker-codes/todo_by).

## Examples

The main idea is, that comments within the source code will be turned into PHPStan errors when a condition is satisfied, e.g. a date reached, a version met, a issue tracker ticket is closed.

```php
<?php

// TODO: 2023-12-14 This comment turns into a PHPStan error as of 14th december 2023
function doFoo() { /* ... */ }

// TODO https://github.com/staabm/phpstan-todo-by/issues/91 fix me when this GitHub issue is closed
class FooClass {}

// TODO: <1.0.0 This has to be in the first major release of this repo
function doBar() { /* ... */ }

// FIXME: phpunit/phpunit:5.3 This has to be fixed when updating phpunit to 5.3.x or higher
function doFooBar() { /* ... */ }

// XXX: php:8 drop this polyfill when php 8.x is required

// TODO: APP-2137 A comment which errors when the issue tracker ticket gets resolved
function doBaz() { /* ... */ }

```
