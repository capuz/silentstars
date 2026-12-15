---
repo: "friedkiwi/sim36"
name: "sim36"
description: "A System/36 simulator"
readmeQualityOk: true
url: "https://github.com/friedkiwi/sim36"
language: "C++"
languages: ["C++"]
languagePcts: [82]
stars: 6
forks: 3
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 4
recentReleases: 3
createdAt: "2026-09-11T17:54:36Z"
lastCommitAt: "2026-12-15T15:07:48Z"
lastReleaseAt: "2026-09-25T21:15:58Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 93
undervaluedScore: 71
maintainers: ["friedkiwi", "danwerner21", "littlejackal"]
openGraphImageUrl: "https://opengraph.githubassets.com/5496b340764e3ab2437c322eff2e73e61cbfa816022d0084ebac1a1821c6c7c9/friedkiwi/sim36"
---

# SIM/36

SIM/36 is a portable, MIT-licensed emulator of the IBM System/36,
written in C++17.

## Status

Experimental. SIM/36 can IPL user-supplied SSP 5.1 and SSP 7.5 volumes.
The repository distributes no IBM media or generated SSP volumes. Generation
of a fresh SSP 5.1 volume from the public distribution diskettes is not yet
complete; see `docs/installing-ssp-5.1.md` for the current frontier.

## Something is broken

I know. Pretty much everything is still broken. If you run into a particular
issue, use the `panic` command. This will ask you for what went wrong, and 
how to reproduce it, and will then create a ZIP file in your temp folder which
will contain the full internal state to help me debug it. Attach this ZIP file
to a Github issue, together with the SIM36 output until that point/

## Documentation

`RUNNING.md` covers building, testing, providing a volume, IPL and
connecting a 5250 client.  `CHANGELOG.md` lists the changes in each release;
pull requests add a fragment under `changelog.d/` (see its `README.md`).

## Licence

MIT.  See `LICENSE`.  Third-party licences are collected in the generated
`THIRD_PARTY_NOTICES`.
