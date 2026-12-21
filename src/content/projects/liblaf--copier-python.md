---
repo: "liblaf/copier-python"
name: "copier-python"
description: "🐍 Copier template for Python packages with uv, nox, MkDocs, typed src layout, and PyPI release automation"
readmeQualityOk: true
url: "https://github.com/liblaf/copier-python"
language: "Jinja"
languages: ["Jinja"]
languagePcts: [76]
topics: ["automation", "python", "continuous-integration", "copier", "code-quality", "github-actions", "jinja", "copier-template", "mkdocs-material", "nox"]
stars: 5
forks: 0
openIssues: 4
closedIssues: 5
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2024-10-16T08:43:26Z"
lastCommitAt: "2026-12-21T14:40:31Z"
lastReleaseAt: "2025-12-06T09:24:18Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 87
undervaluedScore: 70
maintainers: ["renovate[bot]", "liblaf-release-please[bot]", "liblaf"]
openGraphImageUrl: "https://opengraph.githubassets.com/eb28853442cb64527379567e5b2cc66059505bf6a1dfe02230fd13fce00c920f/liblaf/copier-python"
fundingLinks: ["CUSTOM:https://afdian.com/a/liblaf"]
---

# <img src="https://raw.githubusercontent.com/copier-org/copier/refs/heads/master/img/logo.svg" height="28" alt=""> copier-python

Create a typed Python 3.14+ package with [Copier](https://copier.readthedocs.io/) and [uv](https://docs.astral.sh/uv/). This standalone [template](https://github.com/liblaf/copier-python/blob/HEAD/template/) sets up a `src/` layout, Git-based versioning, local linting and type checking, Nox test and benchmark sessions, Zensical API documentation, and GitHub Actions for tests, benchmarks, documentation, and PyPI releases.

## Create a package

You'll need Git, Copier, [uv](https://docs.astral.sh/uv/) (which downloads Python 3.14+ automatically), Bash, GNU coreutils (on `PATH` as `realpath` and `rm`), [ripgrep](https://github.com/BurntSushi/ripgrep), and the [GitHub CLI](https://cli.github.com/). Sign in once with `gh auth login` and install [gh-actions-lock](https://github.com/github/gh-actions-lock):

```bash
gh extension install github/gh-actions-lock
```
