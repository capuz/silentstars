---
repo: "mozilla-l10n/firefox-l10n-source"
name: "firefox-l10n-source"
description: "Source (en-US) localization messages for Firefox"
readmeQualityOk: true
url: "https://github.com/mozilla-l10n/firefox-l10n-source"
language: "Fluent"
languages: ["Fluent"]
languagePcts: [100]
stars: 5
forks: 5
openIssues: 1
closedIssues: 14
watchers: 4
contributors: 48
recentReleases: 0
createdAt: "2024-01-17T16:57:30Z"
lastCommitAt: "2026-12-28T20:43:21Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 97
undervaluedScore: 89
maintainers: ["github-actions[bot]", "dependabot[bot]", "bcolsson"]
openGraphImageUrl: "https://opengraph.githubassets.com/5a63f42cc008ba79517fc077f0f77a701a287a5a4aedf87e9152c7f472bc62f9/mozilla-l10n/firefox-l10n-source"
---

# Firefox Localization: Source

This repository contains the source locale messages for Firefox.
They are extracted from the active branches (Nightly, Beta, Release, ESRs)
by a scheduled [GitHub action](https://github.com/mozilla-l10n/firefox-l10n-source/blob/HEAD/.github/workflows/update.yml),
which produces pull requests that are reviewed by the L10n team before merging.

From here, messages are exposed to translators in [Pontoon](https://pontoon.mozilla.org/).

Note that unless otherwise specified,
files in this repository have been processed from their Source Code Form,
and therefore following our [license](https://github.com/mozilla-l10n/firefox-l10n-source/blob/HEAD/LICENSE) (MPL-2.0)
do not necessarily carry a Source Code Form License Notice.
The Source Code Form for each such file is available from
[mozilla/mozilla-firefox/firefox](https://github.com/mozilla-firefox/firefox).

## Adding a New Firefox Version

Before adding a new supported Firefox version, make sure to merge pending update pull requests
(it will avoid the need to rebase existing PRs). Then:
