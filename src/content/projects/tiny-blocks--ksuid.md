---
repo: "tiny-blocks/ksuid"
name: "ksuid"
description: "Generates and inspects K-Sortable Unique Identifiers for PHP, globally unique and ordered by creation time."
readmeQualityOk: true
url: "https://github.com/tiny-blocks/ksuid"
homepage: "https://tiny-blocks.github.io/ksuid/"
language: "PHP"
languages: ["PHP"]
languagePcts: [94]
topics: ["ksuid", "php", "tiny-blocks", "identifier", "open-source", "unique-identifier", "k-sortable", "sortable-id", "unique-id"]
stars: 6
forks: 1
openIssues: 0
closedIssues: 3
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2023-06-08T15:38:34Z"
lastCommitAt: "2026-12-29T15:44:42Z"
lastReleaseAt: "2026-01-14T03:05:00Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 87
undervaluedScore: 63
maintainers: ["gustavofreze", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/2abf63650bfcf18ee516a32ff4efc69cf0e47952cdd024ea21e5037e5798b2c3/tiny-blocks/ksuid"
---

# Ksuid

Documentation: [tiny-blocks.github.io/ksuid](https://tiny-blocks.github.io/ksuid/)

* [Overview](#overview)
* [Installation](#installation)
* [How to use](#how-to-use)
    + [Creating](#creating)
        - [random](#random)
        - [fromString](#fromstring)
        - [fromBytes](#frombytes)
        - [fromUnixTime](#fromunixtime)
        - [fromTimestamp](#fromtimestamp)
        - [from](#from)
    + [Reading](#reading)
        - [Accessors](#accessors)
        - [inspectFrom](#inspectfrom)
    + [Comparing](#comparing)
        - [equals](#equals)
        - [hashCode](#hashcode)
    + [Converting](#converting)
        - [value and toString](#value-and-tostring)
        - [toJson](#tojson)
        - [JSON](#json)
* [FAQ](#faq)
* [License](#license)
* [Contributing](#contributing)

## Overview

Creates and reads [KSUIDs](https://github.com/segmentio/ksuid), globally unique identifiers that sort by creation time.
Each one holds a timestamp in seconds and 16 random bytes, written as 27 characters that any other implementation of the
format can read.

The order is exact to the second. Two identifiers created in the same second have no defined order.
