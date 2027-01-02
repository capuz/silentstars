---
repo: "sebastinas/cwcwidth"
name: "cwcwidth"
description: "Python bindings for wc(s)width"
readmeQualityOk: true
url: "https://github.com/sebastinas/cwcwidth"
language: "C"
languages: ["C", "Python"]
languagePcts: [60, 30]
stars: 9
forks: 6
openIssues: 0
closedIssues: 9
watchers: 1
contributors: 4
recentReleases: 1
createdAt: "2021-01-23T01:18:41Z"
lastCommitAt: "2027-01-02T10:42:16Z"
lastReleaseAt: "2026-11-13T11:25:30Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "funded", "fork_magnet"]
healthScore: 87
undervaluedScore: 85
maintainers: ["sebastinas", "jquast", "caokai674"]
openGraphImageUrl: "https://opengraph.githubassets.com/a2a0bd154e3aae711514101de87dc98c219f6a8e8743d8fb732c892f8b285e57/sebastinas/cwcwidth"
fundingLinks: ["GITHUB:https://github.com/sebastinas"]
---

# Python bindings for wc(s)width

`cwcwidth` provides Python bindings for `wcwidth` and `wcswidth` functions defined in POSIX.1-2001
and POSIX.1-2008 based on [Cython](https://cython.org/). These functions compute the printable
length of a unicode character/string on a terminal. The module provides the same `wcwidth()` and
`wcswidth()` functions as [wcwidth](https://pypi.org/project/wcwidth/) and its behavior is comparable.

On Windows, widths are computed from Unicode properties provided by the system
[ICU library](https://learn.microsoft.com/en-us/windows/win32/intl/international-components-for-unicode--icu-).
The implementation aims to follow glibc behavior. This requires Windows 10 version 1903 or later.

## Dependencies

* `Cython >= 3.1` (optional, only for building). If Cython is not available, the C files are not
  regenerated from their source.

## Quick installation guide

`cwcwidth` can be installed via `pip`:
```sh
pip install cwcwidth
```
or by running:
```sh
python3 setup.py install
```

In case the extension should be built with the limited Python API, set the environment variable
`USE_LIMITED_API` to any value.
