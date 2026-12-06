---
repo: "EpicEricEE/typst-equate"
name: "typst-equate"
description: "A Typst package for various enhancements for mathematical expressions."
readmeQualityOk: true
url: "https://github.com/EpicEricEE/typst-equate"
language: "Typst"
languages: ["Typst"]
languagePcts: [100]
topics: ["typst", "typst-package", "typst-plugin"]
stars: 48
forks: 7
openIssues: 11
closedIssues: 16
watchers: 2
contributors: 4
recentReleases: 0
createdAt: "2024-07-05T10:50:37Z"
lastCommitAt: "2026-12-06T12:27:33Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 63
undervaluedScore: 27
maintainers: ["EpicEricEE", "TimoKraenzle", "mohe2015"]
openGraphImageUrl: "https://opengraph.githubassets.com/4afcaf196283cc5f22331ac853de1038ab69561ece93a3a0f4a28b856e803252/EpicEricEE/typst-equate"
---

# equate

A package for various enhancements for mathematical expressions.

## Usage

The main function of this package is `equate`, which can be applied in a show-all rule to enable the package features for all equations. The function takes a single positional argument (for the body of the show rule), and several optional keyword arguments for customization:

| Parameter       | Type                | Description                                          | Default  |
| --------------- | ------------------- | ---------------------------------------------------- | -------- |
| `breakable`     | `boolean`, `auto`   | Whether equations can break across pages or columns. | `auto`   |
| `sub-numbering` | `boolean`           | Whether to assign sub-numbers to each equation line. | `false`  |
| `number-mode`   | `"line"`, `"label"` | Which lines of the equation to number.               | `"line"` |

Some notes about these parameters:

- Starting from Typst v0.12.0, there is built-in support for breakable block equations. The `breakable` can still be used to override the default behavior. The value `auto` defers to the `block.breakable` setting in the context of equations.
