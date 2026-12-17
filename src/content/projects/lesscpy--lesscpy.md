---
repo: "lesscpy/lesscpy"
name: "lesscpy"
description: "Python LESS compiler"
readmeQualityOk: true
url: "https://github.com/lesscpy/lesscpy"
homepage: "https://pypi.org/project/lesscpy/"
language: "Less"
languages: ["Less", "Python"]
languagePcts: [50, 39]
topics: ["python", "css", "less", "ply", "compiler", "lex", "yacc"]
stars: 144
forks: 48
openIssues: 30
closedIssues: 43
watchers: 8
contributors: 23
recentReleases: 1
createdAt: "2012-01-28T14:45:59Z"
lastCommitAt: "2026-12-17T11:19:24Z"
lastReleaseAt: "2026-12-17T11:23:15Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 79
undervaluedScore: 39
maintainers: ["saschpe", "wonderg", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/5d6ca3f5732ca50ee9bc217eeafded9e270b03c40e6f0fd432048a2b94022f63/lesscpy/lesscpy"
discussionCount: 1
---

# LESSCPY

Python LESS Compiler.

A compiler written in Python for the LESS language. For those of us not willing
or able to have node.js installed in our environment. Not all features of LESS
are supported. Some features will probably never be supported (JavaScript
evaluation). This program uses PLY (Python Lex-Yacc) to tokenize / parse the
input and is considerably slower than the Node.js compiler.

For more information on LESS:
- http://lesscss.org/
- https://github.com/cloudhead/less.js

Development files:
- https://github.com/lesscpy/lesscpy

## Supported features

- Variables
- String interpolation
- Mixins (nested, calls, closures, recursive)
- Guard expressions
- Parametered mixins (class / id)
- `@arguments`
- Nesting
- Escapes `~/e()`
- Expressions
- Keyframe blocks
- Color functions (lighten, darken, saturate, desaturate, spin, hue, mix, saturation, lightness)
- Other functions (round, increment, decrement, format `'%(...)`)

## Differences from less.js

- All colors are auto-formatted to `#nnnnnn` (for example, `#f7e923`)
- Does not preserve CSS comments

## Not supported

- JavaScript evaluation

## Requirements

- Python 3.11+
- `pip`
