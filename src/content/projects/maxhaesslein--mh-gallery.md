---
repo: "maxhaesslein/mh.gallery"
name: "mh.gallery"
description: "A simple and lightweight PHP gallery, without any dependencies."
readmeQualityOk: true
url: "https://github.com/maxhaesslein/mh.gallery"
homepage: "https://www.maxhaesslein.de/mh-gallery/"
language: "PHP"
languages: ["PHP"]
languagePcts: [83]
topics: ["gallery", "photo-gallery", "php"]
stars: 5
forks: 0
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2023-07-15T13:47:06Z"
lastCommitAt: "2026-12-29T13:47:44Z"
lastReleaseAt: "2024-01-02T18:25:21Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 61
undervaluedScore: 55
maintainers: ["maxhaesslein"]
openGraphImageUrl: "https://opengraph.githubassets.com/9f9215cbe204b7e1ec044cd07c326f607a8958efaebfe5ef067dd6a33db21941/maxhaesslein/mh.gallery"
---

# mh.gallery

A simple and lightweight PHP gallery, without any dependencies. A demo can be found at [gallery.maxhaessle.in](https://gallery.maxhaessle.in).

- this should run on any modern off-the-mill shared hosting environment that supports at least PHP 8.0
- there is no database, the content is just a flat file system on the server
- the folder structure can be independent of the URL structure
- this works without JavaScript (but with it enabled, image navigation gets a bit faster)
- gallery options are stored in .txt files, which makes it easy to port the content to another system
- images are automatically resized to the best resolution for the current viewport size, and are served in modern formats (webp, avif) if possible; resized images are cached on the server, so they don't need to be regenerated every time
- galleries can be hidden, password protected, and/or only accessible via a secret link
- lightmode & darkmode
- released under the GPL 3 license; see license.md for details

This is an early version, there may still be bugs.
