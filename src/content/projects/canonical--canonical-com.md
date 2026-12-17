---
repo: "canonical/canonical.com"
name: "canonical.com"
description: "Repository for the new version of canonical.com"
readmeQualityOk: true
url: "https://github.com/canonical/canonical.com"
language: "HTML"
languages: ["HTML"]
languagePcts: [75]
topics: ["website", "hacktoberfest", "web-and-design"]
stars: 152
forks: 174
openIssues: 25
closedIssues: 776
watchers: 18
contributors: 160
recentReleases: 0
createdAt: "2019-05-30T10:49:18Z"
lastCommitAt: "2026-12-17T10:23:08Z"
status: "thriving"
tags: ["legacy_hero", "fork_magnet"]
healthScore: 99
undervaluedScore: 51
maintainers: ["anthonydillon", "britneywwc", "Skazitron"]
openGraphImageUrl: "https://opengraph.githubassets.com/e2d09c8a60d1e29bdadf14c242fffc7bd0a658ff0b1e5ec4e3663ae166fee621/canonical/canonical.com"
---

# &nbsp;canonical.com

**The new codebase, to replace [the old one](https://github.com/canonical-web-and-design/www.canonical.com/).**

This is the repository for the canonical.com website.

## Architecture overview

This website is written with the help of the [flask](http://flask.pocoo.org/) framework. In order to use functionalities that multiple of our websites here at Canonical share, we import the [base-flask-extension](https://github.com/canonical-web-and-design/canonicalwebteam.flask-base) module.

## Development

The simplest way to run the site is with [the `dotrun` snap](https://github.com/canonical/dotrun/):

```bash
dotrun
```

Afterwards the website will be available at <http://localhost:8002>.

When you start changing files, the server should reload and make the changes available immediately.
