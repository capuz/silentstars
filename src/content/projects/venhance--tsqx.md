---
repo: "vEnhance/tsqx"
name: "tsqx"
description: "Asymptote preprocessor"
readmeQualityOk: true
url: "https://github.com/vEnhance/tsqx"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 20
forks: 5
openIssues: 0
closedIssues: 3
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2016-05-21T12:51:35Z"
lastCommitAt: "2026-12-03T01:55:36Z"
lastReleaseAt: "2025-12-27T03:45:01Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 75
undervaluedScore: 43
maintainers: ["vEnhance", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/b94d5af2878b5e50b04e7fb64a4b86480fc3003abd530727f8c3e170144ab876/vEnhance/tsqx"
---

# TSQX

[Asymptote](https://asymptote.sourceforge.io/) preprocessor
for Euclidean geometry diagrams
descended from the older [TSQ](https://github.com/vEnhance/dotfiles/blob/783dbb40628ba92d76ff51c228789b66522631d2/py-scripts/tsq.py).

## Installation

`pip install tsqx`

Or, Arch Linux users can use [AUR](https://aur.archlinux.org/packages/tsqx).

## Syntax highlighting

- [NeoVim TreeSitter syntax file](https://github.com/extouchtriangle/tree-sitter-tsqx)
- [Older Vim syntax file](https://github.com/vEnhance/dotfiles/blob/main/vim/after/syntax/tsqx.vim) (using regular expressions)

## Documentation

See [Wiki](https://github.com/vEnhance/tsqx/wiki/Documentation).

## Example code

```text
~triangle A B C
D ;= foot A B C
E := midpoint A--B
F' N = (rotate -30 E)(extension A (foot A B C) C E)

circumcircle A B C / 0.2 lightgray /
A--B--C--cycle
A--D
B--F' / dashed blue
```

Generated code:
