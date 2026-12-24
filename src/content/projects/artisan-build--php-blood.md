---
repo: "artisan-build/php-blood"
name: "php-blood"
description: "An independent experiment in reproducing PHP 8.5 behavior in Blood, quirks included."
readmeQualityOk: true
url: "https://github.com/artisan-build/php-blood"
language: "Python"
languages: ["Python"]
languagePcts: [99]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-12-22T21:15:34Z"
lastCommitAt: "2026-12-24T12:34:25Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 45
maintainers: ["edgrosvenor"]
openGraphImageUrl: "https://opengraph.githubassets.com/c389c052f8094c1729635c62f242aff7bb14aa9557d94dd99ae3a98f87898016/artisan-build/php-blood"
---

# php-blood

Can a language with one owner per value reproduce PHP's shared references, including the surprising ones? This experiment implements a small part of the PHP 8.5.7 value model in [Blood](https://blood-lang.org/). When intuition disagrees with PHP, PHP wins.

**The executable can run a small subset of PHP source.** It has a [lexer and parser](https://github.com/artisan-build/php-blood/blob/HEAD/source.blood) written in Blood and a separate instruction input for isolating runtime bugs. It never invokes PHP or Rust. The harness needs PHP only to establish what each program should do.

For floating-point powers, Kin calls the host math library's `pow` through Blood's foreign function interface. This matches the pinned PHP CLI's rounding on Linux. See the [overflow example](https://github.com/artisan-build/php-blood/blob/HEAD/EXPERIMENT.md#parentheses-change-the-type-of-2⁶³).

## Start with a surprising copy

```php
$a = [7];
$c =& $a[0];
$b = $a;
$b[0] = 123;
var_dump($a[0], $b[0]);
```
