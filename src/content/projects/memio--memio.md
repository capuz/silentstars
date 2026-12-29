---
repo: "memio/memio"
name: "memio"
description: "[main] A highly opinionated PHP code generator library"
readmeQualityOk: true
url: "https://github.com/memio/memio"
homepage: "http://memio.github.io/memio/"
language: "PHP"
languages: ["PHP", "Makefile"]
languagePcts: [61, 27]
stars: 336
forks: 23
openIssues: 0
closedIssues: 56
watchers: 12
contributors: 7
recentReleases: 0
createdAt: "2014-10-12T21:48:05Z"
lastCommitAt: "2026-12-29T17:05:33Z"
lastReleaseAt: "2015-02-13T08:44:59Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 99
undervaluedScore: 29
maintainers: ["gnugat"]
openGraphImageUrl: "https://opengraph.githubassets.com/0047d0c38b63d96ce670073bc7a989d19a70fbd6b723cc447f7d79d54051c5e0/memio/memio"
---

# Memio

Memio is a library, it allows you to describe PHP code by building "Model" classes
(e.g. `new Method('__construct')`) and then to generate it using a `PrettyPrinter`!

> **Note**: The actual generation logic is held in [Twig templates](http://twig.sensiolabs.org/).
> If the coding style provided doesn't appeal to you, you can overwrite those templates easily.

## Installation

Install using [Composer](https://getcomposer.org/download):

```console
$ composer require memio/memio:^4.4
```

On an older PHP version, install an older Memio:

| Memio    | PHP              |
|----------|------------------|
| `^4.4`   | `^8.4`           |
| `~4.3.0` | `^8.3`           |
| `~4.2.0` | `^8.2`           |
| `~4.1.0` | `^8.1`           |
| `~4.0.0` | `^8.0`           |
| `^3.0`   | `^7.2 \|\| ^8.0` |

## Full example

We're going to generate a class with a constructor and two readonly properties:
