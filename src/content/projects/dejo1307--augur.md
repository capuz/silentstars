---
repo: "dejo1307/augur"
name: "augur"
description: "Analyze your files for hidden characters and watermarks."
readmeQualityOk: true
url: "https://github.com/dejo1307/augur"
homepage: "https://checkwithaugur.com/"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["c2pa", "file-analysis", "file-sanitization", "metadata", "privacy", "prompt-injection", "security", "steganography", "trojan-source", "unicorn"]
stars: 11
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-08-16T13:28:44Z"
lastCommitAt: "2026-12-24T12:36:54Z"
lastReleaseAt: "2026-08-19T21:40:26Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 71
undervaluedScore: 22
maintainers: ["dejo1307", "inverse"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1335965347/b52e6e67-8c72-449e-a020-bf3a97cb5057"
---

# augur

See what is hidden in a file. Decide what goes. Keep a clean copy.

Files routinely carry things nobody typed: zero-width characters smuggling
instructions to a model, direction controls that make source read differently
than it runs, a word with a Cyrillic letter in the middle of it, GPS coordinates
in a photo, a signed provenance manifest, a zip archive stapled past the end of a
JPEG. Almost none of it is visible, and the usual advice — screenshot it — throws
away the picture's quality to remove the one mark you could already see.

augur shows you the rest.

Nothing in that recording is staged. The two files come from
[`demo/make-fixtures.py`](https://github.com/dejo1307/augur/blob/HEAD/demo/make-fixtures.py), which plants each thing augur
then finds — so you can regenerate them and check the tool against a script that
says exactly what it hid. Including the Content Credential: it is built and
signed by [`demo/c2pa_fixture.py`](https://github.com/dejo1307/augur/blob/HEAD/demo/c2pa_fixture.py) rather than faked, so
the hard binding augur checks is one the fixture really computed.
