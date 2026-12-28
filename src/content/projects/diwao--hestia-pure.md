---
repo: "diwao/hestia-pure"
name: "hestia-pure"
description: "Hestia Pure is a Hugo theme based on Pure CSS."
readmeQualityOk: true
url: "https://github.com/diwao/hestia-pure"
language: "HTML"
languages: ["HTML", "CSS"]
languagePcts: [80, 20]
stars: 24
forks: 7
openIssues: 0
closedIssues: 1
watchers: 2
contributors: 2
recentReleases: 1
createdAt: "2017-06-28T09:14:32Z"
lastCommitAt: "2026-12-28T14:27:40Z"
lastReleaseAt: "2026-12-28T14:33:19Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 97
undervaluedScore: 42
maintainers: ["diwao"]
openGraphImageUrl: "https://opengraph.githubassets.com/e9544f0738ba2675fcec02f59782fbb7b5fe1962d198b1b2c3055a2d21ce5ba7/diwao/hestia-pure"
---

# Hestia Pure

Hestia Pure is a simple Hugo theme built with Pure.css.

[Live demo](https://diwao.github.io/hestia-pure/)

## Requirements

- Hugo 0.161.1 or newer (tested with 0.161.1 and 0.173.2)
- Use the latest security-patched Hugo release for production sites
- No external asset build step is required

## Installation

Clone this repository into your Hugo site's `themes` directory:

```sh
git clone https://github.com/diwao/hestia-pure.git themes/hestia-pure
```

Then set the theme in your site configuration:

```toml
theme = "hestia-pure"
```

## Configuration

The recommended configuration shape is:

```toml
baseURL = "https://example.com/"
locale = "en-US"
title = "Example Site"
theme = "hestia-pure"

[params]
description = "A short description of your site."
keywords = "hugo,theme,blog"
twitter = "example"
github = "example"
facebook = "example"
googleAnalytics = "G-XXXXXXXXXX"
googleCustomSearch = "xxxxxxxxx"

[params.author]
name = "Your Name"
profile = "A short profile shown in the footer."
image = "image/theme/author.png"
```
