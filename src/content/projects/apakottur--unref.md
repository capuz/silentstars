---
repo: "Apakottur/unref"
name: "unref"
description: "An extremely fast Python dead code finder, written in Rust."
readmeQualityOk: true
url: "https://github.com/Apakottur/unref"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [68, 32]
topics: ["code-quality", "dead-code", "linter", "python", "ruff", "static-analysis", "unused-code"]
stars: 210
forks: 5
openIssues: 1
closedIssues: 55
watchers: 1
contributors: 5
recentReleases: 10
createdAt: "2026-11-11T15:27:47Z"
lastCommitAt: "2026-12-29T17:04:27Z"
lastReleaseAt: "2026-11-13T14:39:07Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 99
undervaluedScore: 32
maintainers: ["Apakottur", "github-actions[bot]", "unref-renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/788470cfd5407efd94ed2ae9161c18f29964472d4720af3f4a0bc89d68490e09/Apakottur/unref"
---

# unref

An extremely fast Python dead code finder, written in Rust.

  measured with <a href="https://github.com/Apakottur/unref/blob/main/scripts/benchmark.py"><code>scripts/benchmark.py</code></a>.</i>

- **Fast**: 20x faster than [vulture](https://github.com/jendrikseipp/vulture), it checks all of CPython's Python code in
  under a second.
- **Just works**: built-in rules for pytest, Django, Flask, Pydantic, SQLAlchemy and
  [more](https://unref.readthedocs.io/en/latest/frameworks/), so most projects need little or no
  configuration.
- **Flexible**: works for applications and libraries alike, see
  [what counts as dead code](https://unref.readthedocs.io/en/latest/faq/#what-counts-as-dead-code).
- **Fits your workflow**: runs with `uvx`, as a pre-commit or prek hook, in GitHub Actions, and in
  [VS Code](https://marketplace.visualstudio.com/items?itemName=Apakottur.unref).

**Documentation**: [unref.readthedocs.io](https://unref.readthedocs.io/)

## Getting started

Run it with [`uvx`](https://docs.astral.sh/uv/):

```shell
$ uvx unref check
src/project/models.py:12:7: unused-class 'Account'
src/project/utils.py:40:5: unused-function 'parse_date'
```
