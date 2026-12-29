---
repo: "mcanouil/quarto-badge"
name: "quarto-badge"
description: "Badge is an extension for Quarto to provide a shortcode to display software version or anything as a badge."
readmeQualityOk: true
url: "https://github.com/mcanouil/quarto-badge"
homepage: "http://m.canouil.dev/quarto-badge/"
language: "Lua"
languages: ["Lua"]
languagePcts: [99]
topics: ["quarto", "quarto-extension", "quarto-shortcode", "stable"]
stars: 19
forks: 0
openIssues: 0
closedIssues: 6
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2023-06-20T17:26:57Z"
lastCommitAt: "2026-12-29T14:37:39Z"
lastReleaseAt: "2025-10-24T09:27:43Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 96
undervaluedScore: 56
maintainers: ["mcanouil", "mcanouil-dev[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/656310478/d8d6ff23-b76a-40fc-81dd-e189ff3e4ffd"
fundingLinks: ["GITHUB:https://github.com/mcanouil"]
discussionCount: 1
---

# Badge Extension For Quarto

`badge` is an extension for Quarto to provide a shortcode to display styled badges for software versions, feature status, or any other categorised information.

Define each kind of badge once under `extensions.badge.badges`, then write `{{< badge key value >}}` wherever the label belongs, including inside a heading.

## Installation

```bash
quarto add mcanouil/quarto-badge@3.2.0
```

This will install the extension under the `_extensions` subdirectory.

If you're using version control, you will want to check in this directory.

## Turning the extension off

Set `enabled: false` under `extensions.badge` in the front matter of a page.
The `badge` shortcode then returns nothing on that page.

```yaml
extensions:
  badge:
    enabled: false
```

## Documentation

The full documentation lives at <https://m.canouil.dev/quarto-badge/>: every option, the validation rules, and each feature rendered.

[`example.qmd`](https://github.com/mcanouil/quarto-badge/blob/HEAD/example.qmd) is a short, standalone starting point you can copy.

## Licence

[MIT](https://github.com/mcanouil/quarto-badge?tab=MIT-1-ov-file#readme).
