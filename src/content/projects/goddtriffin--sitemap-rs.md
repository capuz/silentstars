---
repo: "goddtriffin/sitemap-rs"
name: "sitemap-rs"
description: "A Rust library to generate URL, Index, Image, Video, and News sitemaps."
readmeQualityOk: true
url: "https://github.com/goddtriffin/sitemap-rs"
homepage: "https://docs.rs/sitemap-rs"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
topics: ["rust", "sitemap", "sitemap-generator", "xml", "bing-webmaster", "google-search-console", "seo", "seo-optimization", "seo-tools"]
stars: 34
forks: 8
openIssues: 14
closedIssues: 8
watchers: 1
contributors: 6
recentReleases: 0
createdAt: "2022-09-02T19:20:59Z"
lastCommitAt: "2026-12-29T00:16:32Z"
lastReleaseAt: "2026-09-27T21:01:06Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 35
maintainers: ["goddtriffin", "zerafachris", "Yurii201811"]
openGraphImageUrl: "https://opengraph.githubassets.com/ebb653d58d799c23e348c67c74766bc3ddb8a70b48c7f31b86edc884e909ff8d/goddtriffin/sitemap-rs"
---

# sitemap-rs

A Rust library to generate URL, Index, Image, Video, and News sitemaps.

## Features

### Generates sitemaps

- [URL sitemaps](https://www.sitemaps.org/protocol.html)
- [Index sitemaps](https://www.sitemaps.org/protocol.html)
- [Image sitemaps](https://developers.google.com/search/docs/advanced/sitemaps/image-sitemaps)
- [Video sitemaps](https://developers.google.com/search/docs/advanced/sitemaps/video-sitemaps)
- [News sitemaps](https://developers.google.com/search/docs/advanced/sitemaps/news-sitemap)

All text and attribute values are XML-escaped for you (e.g. `&` becomes `&amp;`),
so pass plain, unescaped strings.

### Validates sitemap data

There are a bunch of restrictions as to what data your sitemaps can hold. This
library surfaces these validation issues at struct instantiation time. Now you
don't have to wait for
[Google Search Console](https://search.google.com/search-console/about) or
[Bing Webmaster Tools](https://www.bing.com/webmasters/tools) to alert you of
sitemap issues before you can fix data problems.
