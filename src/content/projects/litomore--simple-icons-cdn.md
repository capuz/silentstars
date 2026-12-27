---
repo: "LitoMore/simple-icons-cdn"
name: "simple-icons-cdn"
description: "🎨 Colorable and resizable CDN for Simple Icons"
readmeQualityOk: true
url: "https://github.com/LitoMore/simple-icons-cdn"
homepage: "https://cdn.simpleicons.org"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["simple-icons", "badgen", "cdn", "notion", "brands", "colors", "simpleicons", "simple-icons-cdn", "icons", "logos"]
stars: 429
forks: 18
openIssues: 1
closedIssues: 22
watchers: 6
contributors: 3
recentReleases: 0
createdAt: "2022-09-28T11:57:31Z"
lastCommitAt: "2026-12-27T15:40:46Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "funded"]
healthScore: 95
undervaluedScore: 30
maintainers: ["LitoMore", "simple-icons[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/9515c51ac10f3196673ebe30391609760db6d28ca80faf785b7e4bf9f88dec21/LitoMore/simple-icons-cdn"
fundingLinks: ["GITHUB:https://github.com/LitoMore"]
---

## Disclaimer

We ask that all users read the [legal disclaimer](https://github.com/simple-icons/simple-icons/blob/develop/DISCLAIMER.md) before using icons from Simple Icons.

## Usage

```text
GET https://cdn.simpleicons.org/:icon_slug/:color?/:dark_mode_color?
```

### Parameters

#### `icon_slug`

You can simply click the icon title on [simpleicons.org](https://simpleicons.org) to copy the slug.

All icon slugs can be found at [slugs.md](https://github.com/simple-icons/simple-icons/blob/master/slugs.md).

#### `color`

Optional. Default to the color of icon from [simpleicons.org](https://simpleicons.org). It supports [hex colors](https://developer.mozilla.org/en-US/docs/Web/CSS/hex-color) and [CSS keywords](https://www.w3.org/wiki/CSS/Properties/color/keywords). Passing in an invalid value will use the default color as a fallback.

#### `dark_mode_color`

Optional. It's used for dark mode and has the same function as `color`. The [CSS prefers-color-scheme](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-color-scheme) will be used when a value is specified.
