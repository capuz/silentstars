---
repo: "phetsims/babel"
name: "babel"
description: "This repo contains the translated strings for PhET's simulations."
readmeQualityOk: true
url: "https://github.com/phetsims/babel"
homepage: "http://scenerystack.org/"
language: "Fluent"
languages: ["Fluent"]
languagePcts: [100]
topics: ["scenerystack"]
stars: 7
forks: 16
openIssues: 5
closedIssues: 21
watchers: 7
contributors: 21
recentReleases: 0
createdAt: "2015-01-06T21:50:50Z"
lastCommitAt: "2026-12-17T05:28:01Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 96
undervaluedScore: 84
maintainers: ["phet-dev"]
openGraphImageUrl: "https://opengraph.githubassets.com/5add2a5a10cb23e332697e5212a4108df2f75cf9c87dfb722dbba27dd7a56a20/phetsims/babel"
---

babel
=====

This repo contains the translated strings for PhET's simulations. The strings are submitted to this repository via a
web-based utility. If you are interested in translating PhET simulations, please see
https://phet.colorado.edu/en/for-translators.

By PhET Interactive Simulations
https://phet.colorado.edu/

### localeData

We have a localeData.json file that is the ground truth for information about the locales that we support.
This is a critical file, since simulation builds always use the tip of babel's main branch to build. Be careful
about modifying this file!

If you modify localeData.json:

1. Run updateLocaleInfo.js (see documentation there). It will update information in various legacy files (e.g.
   localeInfo).
2. Notify the responsible developers for rosetta, weddell, yotta, and the website that localeData/localeInfo were
   updated.

Notes about the format and data:

Locale data was originally based on Java's Locale object, but has been modified. Essentially each locale has the
following data:
