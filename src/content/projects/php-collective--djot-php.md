---
repo: "php-collective/djot-php"
name: "djot-php"
description: "A PHP parser for Djot, a modern light markup language"
readmeQualityOk: true
url: "https://github.com/php-collective/djot-php"
homepage: "https://php-collective.github.io/djot-php/"
language: "PHP"
languages: ["PHP"]
languagePcts: [98]
topics: ["djot", "language", "markdown", "markdown-language", "markup"]
stars: 25
forks: 6
openIssues: 32
closedIssues: 43
watchers: 1
contributors: 8
recentReleases: 0
createdAt: "2025-11-27T11:54:20Z"
lastCommitAt: "2026-12-29T12:40:42Z"
lastReleaseAt: "2025-12-11T16:42:23Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 87
undervaluedScore: 62
maintainers: ["dereuromark", "nourddinak", "sarthakshetty94"]
openGraphImageUrl: "https://opengraph.githubassets.com/7f4f1c215383843d0234069a545d3e6d88f847c4746427a5a0b5aa719fe2b801/php-collective/djot-php"
fundingLinks: ["GITHUB:https://github.com/dereuromark"]
---

# Djot PHP

A PHP parser for [Djot](https://djot.net/), a modern light markup language created by John MacFarlane (author of CommonMark/Pandoc).

## Installation

```bash
composer require php-collective/djot
```

## Quick Start

```php
use Djot\DjotConverter;

$converter = new DjotConverter();
$html = $converter->convert('Hello *world*!');
// Output: <p>Hello <strong>world</strong>!</p>
```

## Features

- **Block elements**: Headings, paragraphs, code blocks, block quotes, lists, tables, divs, definition lists, line blocks
- **Inline elements**: Emphasis, strong, links, images, code, superscript, subscript, highlight, insert, delete
- **Advanced**: Footnotes, math expressions, symbols, block attributes, raw HTML blocks, comments
- **Smart typography**: Curly quotes, en/em dashes, ellipsis
- **Multiple renderers**: HTML, plain text, Markdown, ANSI terminal output
- **Extensions**: Built-in extensions for external links, TOC, heading permalinks, @mentions and #tags, autolinks, figure groups, default attributes, and citations
- **Extensible**: Custom inline/block patterns, render events
- **Editor integration**: Opt-in `data-source-line` stamping on blocks, nested blocks, list…
