---
repo: "martian56/raven-web"
name: "raven-web"
description: "Static-first frontend library for Raven where you never write JavaScript"
readmeQualityOk: true
url: "https://github.com/martian56/raven-web"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["frontend", "html", "raven", "ssg", "static-site-generator", "raven-language", "web-development"]
stars: 12
forks: 0
openIssues: 0
closedIssues: 6
watchers: 1
contributors: 1
recentReleases: 2
createdAt: "2026-07-14T16:48:38Z"
lastCommitAt: "2026-12-18T05:41:40Z"
lastReleaseAt: "2026-07-15T15:38:37Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 43
maintainers: ["martian56"]
openGraphImageUrl: "https://opengraph.githubassets.com/b68e78e215b876454aaa77653e9100afd0493905563ca23fc424f582db93822d/martian56/raven-web"
---

# raven-web

raven-web is a static-first frontend library for Raven where you never write
JavaScript. Build components from structs and impl blocks, describe interactions
as typed values, and emit a deployable directory of HTML, CSS, JavaScript, and
static files. raven-web owns 100% of the generated JavaScript; the public API
never accepts a raw JS string.

It stays browser-framework-agnostic. Tailwind, UnoCSS, handwritten CSS, a
design-system bundle, or a raven-web `Theme` are all just CSS.

## Install

Add the latest release to `rv.toml`:

```toml
[dependencies]
"github.com/martian56/raven-web" = "v0.28.0"
```

Raven Web needs Raven 3.11.0 or newer and is tested on Linux and Windows.

## Quickstart

One file is a whole project. Save this as `site.rv` next to the `rv.toml`
above (or copy `examples/starter.rv`):
