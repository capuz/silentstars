---
repo: "lbliii/patitas"
name: "patitas"
description: "ฅᨐฅ Patitas — CommonMark Markdown parser for Python 3.14+ with typed AST and free-threading"
readmeQualityOk: true
url: "https://github.com/lbliii/patitas"
homepage: "https://lbliii.github.io/patitas/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["commonmark", "free-threading", "markdown-parser", "parser", "ssg", "ast", "python", "state-machine", "nogil", "python314"]
stars: 5
forks: 1
openIssues: 28
closedIssues: 25
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-01-13T02:04:36Z"
lastCommitAt: "2026-12-13T19:22:47Z"
lastReleaseAt: "2026-06-15T17:38:29Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 63
undervaluedScore: 53
maintainers: ["lbliii", "lbeezr", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/9e77f3fe8f950df02007442ea6d89f3f772156e576c0a75076ca76cb277d294f/lbliii/patitas"
discussionCount: 1
---

# ฅᨐฅ Patitas

**A Python Markdown parser and CommonMark parser for typed ASTs, frontmatter, directives, and notebook content.**

```python
from patitas import Markdown

md = Markdown()
html = md("# Hello **World**")
```

---

## Choose how to read a document

`Markdown()` keeps the existing defaults, including automatic heading IDs,
directives and roles. Choose a profile explicitly for new integrations.

```python
from patitas import Markdown

plain = Markdown(profile="commonmark")
guide = Markdown(profile="patitas", plugins=["strikethrough"])

assert plain("# Setup") == "<h1>Setup</h1>\n"
assert guide("# Setup") == '<h1 id="setup">Setup</h1>\n'
assert guide("~~old~~") == "<p><del>old</del></p>\n"
```

CommonMark reads directive markers as ordinary Markdown. Patitas Markdown
supports [compact cards, steps and tabs](https://github.com/lbliii/patitas/blob/HEAD/site/content/docs/directives/compact.md)
alongside explicit [MyST-inspired](https://mystmd.org/) forms. It flags unmatched
named closers and preserves unknown directives visibly. Neither profile
sanitizes HTML. See the [profile and editing example](https://github.com/lbliii/patitas/blob/HEAD/examples/basic/profiles.py).
