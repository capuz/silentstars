---
repo: "maximilionus/lucidglyph"
name: "lucidglyph"
description: "Improvements for the Linux font rendering stack"
readmeQualityOk: true
url: "https://github.com/maximilionus/lucidglyph"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
topics: ["freetype", "freetype2", "linux", "fontconfig", "freetype-envision"]
stars: 421
forks: 18
openIssues: 7
closedIssues: 17
watchers: 7
contributors: 3
recentReleases: 0
createdAt: "2023-11-26T18:42:36Z"
lastCommitAt: "2026-12-29T00:11:59Z"
lastReleaseAt: "2024-06-29T15:17:42Z"
status: "thriving"
tags: []
healthScore: 87
undervaluedScore: 31
maintainers: ["maximilionus", "aw1cks"]
openGraphImageUrl: "https://opengraph.githubassets.com/0cb6fffd1694a9fc11ebe6f5804fc2ddee24fc271cd0a4d12c602c5ede745861/maximilionus/lucidglyph"
---

## About
Improvements for the Linux font rendering stack.

Includes tweaks for FreeType, Fontconfig, and other components. See
[Details](#details) for more information, and [Notes](#notes) for the list of
after-install recommendations and known issues with their possible mitigations.

**What it does?**
- Improves clarity of medium and small fonts.
- Ensures consistent rendering across displays with varying pixel densities.
- Keeps system components and fonts intact. Only rendering tweaks.

Visual comparison is available on the project's
[wiki page](https://github.com/maximilionus/lucidglyph/wiki/Comparison).

> Note that this project is just a collection of tweaks that reflect the
> author's vision on how font rendering should look like.
>
> Due to the nature of the rendering stack features used in this project being
> still experimental or even completely not supported by most of the Linux
> desktop environments (like proper gamma correction and blending), correct
> rendering cannot be guaranteed in some cases.
