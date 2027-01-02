---
repo: "markup-carve/carve-php"
name: "carve-php"
description: "PHP implementation of Carve - a lightweight markup language for documents and the web."
readmeQualityOk: true
url: "https://github.com/markup-carve/carve-php"
homepage: "https://markup-carve.github.io/carve/"
language: "PHP"
languages: ["PHP"]
languagePcts: [100]
topics: ["carve", "djot", "markdown", "markup", "parser", "php"]
stars: 7
forks: 2
openIssues: 2
closedIssues: 2620
watchers: 1
contributors: 4
recentReleases: 10
createdAt: "2026-05-13T20:57:47Z"
lastCommitAt: "2027-01-02T10:38:58Z"
lastReleaseAt: "2026-12-30T21:55:24Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 100
undervaluedScore: 74
maintainers: ["dereuromark"]
openGraphImageUrl: "https://opengraph.githubassets.com/a4ac6558d696725b5db90e266cab9047ef2b0936861a6cac3f383b53d15bf30b/markup-carve/carve-php"
fundingLinks: ["GITHUB:https://github.com/dereuromark"]
---

# carve-php

carve-php parses, renders, lints, formats, and imports Carve for PHP applications. See the [Carve documentation](https://markup-carve.github.io/carve/) for the language.

## Install

```sh
composer require markup-carve/carve-php
```

Requires PHP 8.2 or later with `ext-ctype` and `ext-mbstring`. Import needs `ext-dom`; Markdown and GFM import also need `league/commonmark:^2.10.10`, and Djot import needs `php-collective/djot:0.1.39`.

## Usage

```php
use MarkupCarve\Carve\Carve;

$html = Carve::render("# Title\n\nSome *strong* text.\n");
$source = Carve::importDocument('<p>Hi <em>there</em></p>')->source;
$canonical = Carve::format($source);
```

## Semantic Git diffs and merges

Put Composer's `vendor/bin` on your PATH and check `carve git --help`. Add this line to `.gitattributes`, or to `.git/info/attributes` for a private setup.

```gitattributes
*.crv diff=carve merge=carve
```

Enable both drivers in each clone. Installing the package or adding attributes alone leaves Git's configuration unchanged.

```sh
git config --local diff.carve.command 'carve git diff'
git config --local merge.carve.driver 'carve git merge --markers %O %A %B %P'
```
