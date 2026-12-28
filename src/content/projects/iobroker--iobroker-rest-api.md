---
repo: "ioBroker/ioBroker.rest-api"
name: "ioBroker.rest-api"
description: "Swagger UI for ioBroker"
readmeQualityOk: true
url: "https://github.com/ioBroker/ioBroker.rest-api"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [55, 45]
topics: ["iobroker", "swagger-ui", "smarthome", "rest-api"]
stars: 14
forks: 11
openIssues: 5
closedIssues: 79
watchers: 3
contributors: 12
recentReleases: 0
createdAt: "2017-09-13T21:35:10Z"
lastCommitAt: "2026-12-28T16:15:03Z"
lastReleaseAt: "2024-07-13T13:00:40Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 90
undervaluedScore: 77
maintainers: ["GermanBluefox", "dependabot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/f7969d54a30f9d51ac05af0ffdb2ed47b90682777ae288e056c7cb0876db4b92/ioBroker/ioBroker.rest-api"
---

# REST-API adapter

  [](https://www.npmjs.com/package/iobroker.rest-api)

**This adapter uses Sentry libraries to automatically report exceptions and code errors to the developers.** For more details and for information on how to disable the error reporting, see [Sentry-Plugin Documentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry)! Sentry reporting is used starting with js-controller 3.0.

This is a RESTFul interface to read the objects and states from ioBroker and to write/control the states over HTTP Get/Post requests.

The purpose of this adapter is similar to simple-api. But this adapter supports long-polling and URL hooks for subscribing.

It has a beneficial web interface to play with the requests:

## Usage
Call in browser `http://ipaddress:8093/` and use Swagger UI to request and modify the states and objects.
