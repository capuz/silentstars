---
repo: "szymon6927/szymonmiks.pl"
name: "szymonmiks.pl"
description: "my personal website"
readmeQualityOk: true
url: "https://github.com/szymon6927/szymonmiks.pl"
language: "Python"
languages: ["Python", "HTML"]
languagePcts: [64, 28]
stars: 37
forks: 6
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2018-08-16T16:56:20Z"
lastCommitAt: "2026-12-29T10:29:01Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 89
undervaluedScore: 39
maintainers: ["SzymonMiksKaizen"]
openGraphImageUrl: "https://opengraph.githubassets.com/ee0f477326ba7ff1e2512767c1291ef6b73332d601b7bdc70aa2914bb700538d/szymon6927/szymonmiks.pl"
---

# szymonmiks.pl

My personal website [szymonmiks.pl](https://szymonmiks.pl) and blog [blog.szymonmiks.pl](https://blog.szymonmiks.pl).

## Repository layout

| Path | What it is |
|---|---|
| `index.html`, `errors/404.html` (MyDevil serves custom error pages only from `errors/`), `cv/`, `css/`, `js/`, `img/`, `video/` | Static personal website (Bootstrap 4 + Argon, vendored in `css/vendors`, `js/vendors`) |
| `blog/` | Hugo blog, Stack theme as a git submodule (see [blog/README.md](https://github.com/szymon6927/szymonmiks.pl/blob/HEAD/blog/README.md)) |
| `blog/examples/` | Tested Python code examples referenced from blog posts |
| `szymonmiks-deployment/` | Manual SFTP deployment of the website and the blog |

## Prerequisites

- [Git](https://git-scm.com/downloads), Make
- Python 3.14 (e.g. via [pyenv](https://github.com/pyenv/pyenv)) and [Poetry](https://python-poetry.org/) 2.x
- [Hugo](https://gohugo.io/) >= 0.157 and [Dart Sass](https://sass-lang.com/dart-sass/) for the blog
- Docker, for the integration tests (SFTP, Wiremock)
- [pre-commit](https://pre-commit.com/) (`uv tool install pre-commit`)
- [wkhtmltopdf](https://wkhtmltopdf.org/), only to regenerate the CV PDF
