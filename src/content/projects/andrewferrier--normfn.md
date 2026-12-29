---
repo: "andrewferrier/normfn"
name: "normfn"
description: "Normalize filenames, in particular focusing on shifting/adding dates to make them more useful."
readmeQualityOk: true
url: "https://github.com/andrewferrier/normfn"
language: "Python"
languages: ["Python"]
languagePcts: [97]
stars: 16
forks: 1
openIssues: 4
closedIssues: 80
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2015-04-02T16:34:38Z"
lastCommitAt: "2026-12-29T17:06:08Z"
lastReleaseAt: "2024-08-11T16:54:49Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 93
undervaluedScore: 66
maintainers: ["andrewferrier", "dependabot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/f1e11db67fe877d4f87221021f7dff80432c1e517037ea87e618220ec91348f2/andrewferrier/normfn"
---

# normfn

`normfn` is a command-line utility that helps you to 'normalize' (rename) files
and directories to use a leading [ISO-8601](https://xkcd.com/1179/) date prefix
(`YYYY-MM-DD-rest-of-name.ext`), inspired by Mark Hurst's file naming strategy
from [Bit Literacy](https://bitliteracy.com/). The date is derived from the
filename or one of the file's timestamps.

ISO-8601 is used because it is the only date format that is unambiguous across
locales - `03/04/2024` means March 4th in the US and April 3rd in the UK, but
`2024-03-04` means exactly one thing everywhere. It also sorts
lexicographically: alphabetical order and chronological order are the same
thing, so files sort naturally and consistently in any file manager, shell
listing, or search result.

Embedding timestamps in a filename is helpful because OS-level file timestamps
(creation time, modification time) are fragile. They are routinely lost when
files are copied, emailed, or moved between systems. Embedding the date directly
in the filename makes it a permanent part of the file's identity.

[A short video introduction to normfn](https://www.youtube.com/watch?v=thtfyhCpzUA).
