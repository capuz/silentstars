---
repo: "infra-geo-ouverte/igo2-lib"
name: "igo2-lib"
description: "Librairie Infrastructure Géomatique Ouverte 2.0 (IGO-2) / Open GIS Infrastructure 2.0 Library"
readmeQualityOk: true
url: "https://github.com/infra-geo-ouverte/igo2-lib"
homepage: "https://infra-geo-ouverte.github.io/igo2-lib/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [88]
topics: ["igo", "igo2-library", "angular", "openlayers", "javascript", "gis", "mapping"]
stars: 43
forks: 28
openIssues: 20
closedIssues: 389
watchers: 16
contributors: 41
recentReleases: 0
createdAt: "2017-04-06T15:07:50Z"
lastCommitAt: "2026-12-21T14:40:40Z"
lastReleaseAt: "2019-02-07T20:03:31Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 97
undervaluedScore: 61
maintainers: ["pelord", "semantic-release-bot", "alecarn"]
openGraphImageUrl: "https://opengraph.githubassets.com/40bac92ddab94f87c393e291094d60a473991bf60d1d62fe3c74c0d4e6862bdc/infra-geo-ouverte/igo2-lib"
discussionCount: 0
---

# IGO2 Library

This repository is home to the IGO2 Library on which IGO2 is built. IGO2 and this library are open source projects using Angular, Angular Material and OpenLayers. While IGO2 is mapping oriented, this library can easily serve other purposes as it contains many components and services that may benefit any web application.

## Description

IGO2 library is divided into several elements:

- @igo2/utils : Basic utilies without dependency (ex: base64, clipboard, uuid)

- @igo2/core : Element affecting the core of the application (ex: config, language, message, media, request)

- @igo2/common : Library containing reusable components (ex: clickout, drag-drop, list, panel, spinner, table)

- @igo2/auth : Library grouping the authentication and security module

- @igo2/geo : Library containing the geomatic components. Depends on Openlayers.

- @igo2/context : Library of components uniting @igo2/geo and @igo2/auth

- @igo2/integration : Library integrate basic components
