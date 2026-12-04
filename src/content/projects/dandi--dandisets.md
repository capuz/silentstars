---
repo: "dandi/dandisets"
name: "dandisets"
description: "1244 Dandisets (1.2 PB of the archive's 3.3 PB; 6 mirrors outdated, 2.0 PB behind: 001412, 000571, 001697, ...).  DataLad super-dataset of all Dandisets from https://github.com/dandisets"
readmeQualityOk: true
url: "https://github.com/dandi/dandisets"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [73, 27]
topics: ["datalad", "data", "git-annex"]
stars: 14
forks: 2
openIssues: 16
closedIssues: 184
watchers: 3
contributors: 13
recentReleases: 0
createdAt: "2019-08-16T20:30:44Z"
lastCommitAt: "2026-12-04T04:35:42Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 98
undervaluedScore: 67
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/c0a70923211427254cfb2d98c0c9b5a5a42d38da72d7d320e0056db18884df24/dandi/dandisets"
---

This repository is a [Datalad](https://www.datalad.org) super-dataset
containing Datalad datasets mirroring each of the Dandisets on
<https://dandiarchive.org>.  The mirrors are updated by a cronjob on an hourly
basis.

The repository and all of the Dandisets within can be cloned by running:

    datalad install -r https://github.com/dandi/dandisets

See <https://handbook.datalad.org> and <https://docs.dandiarchive.org>
for more information.
