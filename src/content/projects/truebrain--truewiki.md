---
repo: "TrueBrain/TrueWiki"
name: "TrueWiki"
description: "A wikiserver alternative to mediawiki and gollum"
readmeQualityOk: true
url: "https://github.com/TrueBrain/TrueWiki"
language: "Python"
languages: ["Python"]
languagePcts: [90]
stars: 47
forks: 9
openIssues: 0
closedIssues: 36
watchers: 3
contributors: 5
recentReleases: 0
createdAt: "2020-10-26T09:31:34Z"
lastCommitAt: "2026-12-20T14:57:15Z"
lastReleaseAt: "2020-11-14T12:32:11Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 97
undervaluedScore: 46
maintainers: ["TrueBrain", "dependabot[bot]", "ChetanChekuri"]
openGraphImageUrl: "https://opengraph.githubassets.com/4f5ffd7b8992ccace289cb688eec0015397d6ebc5c6054f97cb21d54a369a240/TrueBrain/TrueWiki"
discussionCount: 3
---

# TrueWiki

TrueWiki is an opinionated wikitext server similar to [MediaWiki](https://github.com/wikimedia/mediawiki) and/or [gollum](https://github.com/gollum/gollum).
As default storage it uses GitHub (instead of a database).

- [Opinionated](#opinionated)
- [Configuration](#configuration)
- [Configuration / GitHub](#using-github)
- [Configuration / GitLab](#using-gitlab)
- [Development](#development)
- [Why Yet-Another-Wiki-Server](#why-yet-another-wiki-server)

## Opinionated

TrueWiki iterates over what MediaWiki offers to bring a more modern approach to a wiki.
These opinions are described below.

### Wikitext

Although most of the wikitext is compatible with the one implemented by MediaWiki, TrueWiki is a lot more strict and accepts less mistakes.

For example, `[[ File:en/MyFile.png ]]` is an error, as there should not be a space between `…
