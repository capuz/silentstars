---
repo: "Liturgical-Calendar/LiturgicalCalendarAPI"
name: "LiturgicalCalendarAPI"
description: "A PHP script / API endpoint that will generate the Roman Catholic liturgical calendar for any given year, calculating the mobile festivities and the precedence of solemnities, feasts, memorials..."
readmeQualityOk: true
url: "https://github.com/Liturgical-Calendar/LiturgicalCalendarAPI"
language: "PHP"
languages: ["PHP"]
languagePcts: [98]
topics: ["liturgy", "catholicism", "liturgical", "calendar", "festivities", "feasts", "memorial", "feast", "catholic", "solemnity"]
stars: 115
forks: 38
openIssues: 47
closedIssues: 296
watchers: 5
contributors: 28
recentReleases: 0
createdAt: "2017-07-25T23:01:15Z"
lastCommitAt: "2026-12-14T19:51:06Z"
lastReleaseAt: "2021-12-26T17:59:42Z"
status: "thriving"
tags: ["legacy_hero", "funded"]
healthScore: 97
undervaluedScore: 47
maintainers: ["JohnRDOrazio", "weblate"]
openGraphImageUrl: "https://opengraph.githubassets.com/33953c3b8af7acb798ff1dc0d3e99b2103bae06212f00fe9a6d9e42a88c1c5f0/Liturgical-Calendar/LiturgicalCalendarAPI"
fundingLinks: ["GITHUB:https://github.com/Liturgical-Calendar", "GITHUB:https://github.com/BibleGet-I-O", "GITHUB:https://github.com/JohnRDOrazio", "CUSTOM:https://paypal.com/cgi-bin/webscr?cmd=_s-xclick&hosted_button_id=HDS7XQKGFHJ58"]
discussionCount: 12
---

alt="OpenAPI validation result" />
                         alt="OpenAPI validation result" />

# Liturgical Calendar

An API (PSR‑7/15/17 compliant) written in PHP that will generate the liturgical calendar for any given year, based on the General Roman Calendar,
calculating the mobile festivities and the precedence of solemnities, feasts, memorials...
Can also produce calendar data for nations, dioceses, or groups of dioceses.
This calendar data can be served in various formats such as JSON, YAML, XML, or ICS.
More information [on the website](https://litcal.johnromanodorazio.com/).

OpenAPI documentation [can be found here](https://litcal.johnromanodorazio.com/dist/) (kudos to @MichaelRShelton for generating the docs from the Swagger docker image).

The API is packaged as a composer library: run `composer install` to setup the autoload functionality.

Some characteristics of this API:
