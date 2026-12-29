---
repo: "tiny-blocks/encoder"
name: "encoder"
description: "Encodes and decodes arbitrary strings to and from Base62 for PHP."
readmeQualityOk: true
url: "https://github.com/tiny-blocks/encoder"
homepage: "https://tiny-blocks.github.io/encoder/"
language: "PHP"
languages: ["PHP"]
languagePcts: [85]
topics: ["base62", "open-source", "php", "tiny-blocks", "decoder", "encoder", "base62-encoding", "encoding"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2023-06-06T23:55:20Z"
lastCommitAt: "2026-12-29T15:44:49Z"
lastReleaseAt: "2026-01-13T01:56:07Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 76
undervaluedScore: 51
maintainers: ["gustavofreze", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/6c5b0741adab3c4afbad3f264830694b9d9f6e14c3050e24044dd99ce84409a2/tiny-blocks/encoder"
---

# Encoder

Documentation: [tiny-blocks.github.io/encoder](https://tiny-blocks.github.io/encoder/)

* [Overview](#overview)
* [Installation](#installation)
* [How to use](#how-to-use)
    + [Creating](#creating)
        - [from](#from)
    + [Converting](#converting)
        - [encode](#encode)
        - [decode](#decode)
        - [Untrusted input](#untrusted-input)
* [License](#license)
* [Contributing](#contributing)

## Overview

Encodes any string, binary data included, to Base62 and back. Base62 uses only digits and letters, so the result is
compact and safe in a URL without escaping.

Encoding is not encryption. Anyone can decode the value.

## Installation

```bash
composer require tiny-blocks/encoder
```

It requires a 64-bit build of PHP and no extension.

## How to use

`Base62` implements the `Encoder` interface, which has the methods `encode` and `decode`. Depend on the interface in
your own classes.

```php
<?php

declare(strict_types=1);

use TinyBlocks\Encoder\Base62;

$encoded = Base62::from(value: 'Hello world!')->encode();
$decoded = Base62::from(value: $encoded)->decode();

echo $encoded; # T8dgcjRGuYUueWht
echo $decoded; # Hello world!
```
