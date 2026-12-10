---
repo: "thejesh23/sigdrift"
name: "sigdrift"
description: "Find parameter names in hand-written Sphinx docs that the real function rejects as keywords"
readmeQualityOk: true
url: "https://github.com/thejesh23/sigdrift"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["documentation", "linter", "python", "rst", "sphinx"]
stars: 15
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-12-06T05:40:55Z"
lastCommitAt: "2026-12-10T15:55:42Z"
lastReleaseAt: "2026-12-06T12:06:18Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 46
maintainers: ["thejesh23"]
openGraphImageUrl: "https://opengraph.githubassets.com/aea61453329b29966bbac61188a36a73a0352b6b425664cc7c18940b280b9a4d/thejesh23/sigdrift"
---

# sigdrift

Catch parameter names in hand-written Sphinx docs that don't match the code.

```rst
.. function:: loads(data, *, fmt=None, dict_type=dict, aware_datetime=False)
```

```python
>>> plistlib.loads(data=b"...")
TypeError: loads() got an unexpected keyword argument 'data'
```

Python's docs say `data`; the code says `value`. Anyone who copies the name
from the docs, including a code assistant, gets a `TypeError`. Docstring
linters don't see this, because the signature lives in an `.rst` or MyST `.md`
file, not in a docstring. sigdrift reads those signatures, imports what they
describe and checks whether Python would accept each documented name as a
keyword argument.

It runs as a command-line tool, a Sphinx extension, a pre-commit hook or a
GitHub Action, and reads both reStructuredText and MyST Markdown. It can also
check [translations](#translations) of the docs. On CPython's own docs it finds
214 mismatches in under a second.

## Install

```console
$ pip install sigdrift
```

Python 3.11 or later, no dependencies. Install it in the same environment as
the package whose docs you're checking: sigdrift imports it to read the real
signatures.
