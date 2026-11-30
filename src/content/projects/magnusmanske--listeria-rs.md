---
repo: "magnusmanske/listeria_rs"
name: "listeria_rs"
description: "Repo for the Wikimedia Listeria bot"
readmeQualityOk: true
url: "https://github.com/magnusmanske/listeria_rs"
homepage: "https://listeria.toolforge.org/"
language: "Rust"
languages: ["Rust"]
languagePcts: [93]
topics: ["wikidata"]
stars: 28
forks: 7
openIssues: 8
closedIssues: 161
watchers: 4
contributors: 6
recentReleases: 0
createdAt: "2019-06-11T15:32:03Z"
lastCommitAt: "2026-11-30T12:34:51Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 94
undervaluedScore: 61
maintainers: ["magnusmanske"]
openGraphImageUrl: "https://opengraph.githubassets.com/2d88681c9529021c9f05f768e04be78dbc6cdae41a2c74ed5350ea314d804aff/magnusmanske/listeria_rs"
discussionCount: 4
---

# Listeria on Wikimedia wikis
This is the code base that runs the Listeria bot on Wikimedia wikis.

To enable it on your wikipedia:

- Create a template with the name `Wikidata list` (or a local equivalent) on your wiki, and add it to https://www.wikidata.org/wiki/Q19860885
- Create a template with the name `Wikidata list end` (or a local equivalent) on your wiki, and add it to https://www.wikidata.org/wiki/Q19860887
- Wait a day (max) for the update of wikis and pages.

# SPARQL servers

A list's queries go to the wikibase's default SPARQL endpoint unless the
`Wikidata list` template names another one with `sparql_endpoint=<name>`, where
`<name>` is an entry from the bot's `sparql_endpoints` configuration (never a
URL). The parameter stores the server, so a list moved to QLever/WDQS v2 keeps
using it even after the default moves.
