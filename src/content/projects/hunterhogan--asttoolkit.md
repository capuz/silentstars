---
repo: "hunterhogan/astToolkit"
name: "astToolkit"
description: "A toolkit for manipulating and transforming Python Abstract Syntax Trees (AST)."
readmeQualityOk: true
url: "https://github.com/hunterhogan/astToolkit"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["abstract-syntax-tree", "ast"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 13
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2025-04-27T15:58:16Z"
lastCommitAt: "2026-12-26T20:43:20Z"
lastReleaseAt: "2025-05-17T16:53:37Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 96
undervaluedScore: 76
maintainers: ["hunterhogan", "claude", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/6e3b458e4576e3f9cb00920082ab27087357224762bfb9f18b0dda1f03162bef/hunterhogan/astToolkit"
fundingLinks: ["GITHUB:https://github.com/hunterhogan", "PATREON:https://patreon.com/integrated", "CUSTOM:https://www.paypal.me/hunterhogan", "CUSTOM:https://hunterthinks.com/support", "LIBERAPAY:https://liberapay.com/HunterHogan", "KO_FI:https://ko-fi.com/hunterhogan", "BUY_ME_A_COFFEE:https://buymeacoffee.com/hunterhogan", "THANKS_DEV:https://thanks.dev/u/gh/hunterhogan"]
---

# astToolkit

## Easily and Confidently Transform Python Code Using Unadulterated AST Classes

astToolkit provides composable, typed tools for analyzing, transforming, and generating Python code. Select the nodes you care about, describe an action, and apply it through a visitor.

**Compatibility with the standard library's [`ast`](https://docs.python.org/3/library/ast.html) is an intentional design goal.** astToolkit works directly with the same `ast.AST` objects. You can parse with `ast`, transform with astToolkit, and return to `ast` for inspection, unparsing, or compilation. There is no conversion step or separate tree representation.

```python
import ast
from astToolkit import Grab, IfThis, NodeChanger, Then

astModule: ast.Module = ast.parse('result = value * 2')

NodeChanger(
    IfThis.isNameIdentifier('value'),
    Grab.idAttribute(Then.replaceWith('amount')),
).visit(astModule)

print(ast.unparse(astModule))
# result = amount * 2
```

This changes the identifier on the existing `ast.Name` node. The module and its nodes remain available to your own visitors and other tools that work with stdlib ASTs.

## Installation

Requires **Python 3.14 or later**.
