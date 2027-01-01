---
repo: "WordPress/wp-consent-level-api"
name: "wp-consent-level-api"
description: "An API that allows consent management plugins to work together through a standardized interface. Planned for adoption to WordPress Core."
readmeQualityOk: true
url: "https://github.com/WordPress/wp-consent-level-api"
homepage: "https://wordpress.org/plugins/wp-consent-api/"
language: "PHP"
languages: ["PHP", "JavaScript"]
languagePcts: [55, 38]
topics: ["consent-management", "dma", "gdpr"]
stars: 97
forks: 45
openIssues: 0
closedIssues: 25
watchers: 24
contributors: 82
recentReleases: 2
createdAt: "2019-11-07T18:42:50Z"
lastCommitAt: "2027-01-01T11:40:17Z"
lastReleaseAt: "2027-01-01T11:39:17Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 96
undervaluedScore: 55
maintainers: ["rlankhorst", "dependabot[bot]", "szepeviktor"]
openGraphImageUrl: "https://opengraph.githubassets.com/5eed88c60f7e3381d8001be154c03c307c8a700f17e779fc8636f696ab9bfdad/WordPress/wp-consent-level-api"
discussionCount: 2
---

WP Consent API
======================
**Contributors**: RogierLankhorst, xkon, aurooba, mujuonly, phpgeek, paapst, aahulsebos, mundschenk-at

**Tags**: consent, privacy

**Requires at least**: 5.0

**License**: GPL2

**Tested up to**: 6.8

**Requires PHP**: 7.4

**Stable tag**: 1.0.0

Description
-----------
Consent API to read and register the current consent category, allowing consent management plugins and other plugins to work together, improving compliancy.

**Documentation:** see the [wiki](https://github.com/WordPress/wp-consent-level-api/wiki). Its source is in [docs/wiki](https://github.com/WordPress/wp-consent-level-api/blob/HEAD/docs/wiki).

What problem does this plugin solve?
------------------------------------
Currently it is possibly for a consent management plugin to block third party services like Facebook, Google Maps, Twitter, etc. But if a WordPress plugin places a PHP cookie, a consent management plugin cannot prevent this.

Secondly, there are plugins that integrate tracking code on the clientside in javascript files that, when blocked, break the site.
