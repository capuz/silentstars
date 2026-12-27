---
repo: "TryGhost/express-hbs"
name: "express-hbs"
description: "Express handlebars template engine with inheritance, partials, i18n and async helpers."
readmeQualityOk: true
url: "https://github.com/TryGhost/express-hbs"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [90]
stars: 457
forks: 84
openIssues: 9
closedIssues: 76
watchers: 23
contributors: 48
recentReleases: 0
createdAt: "2012-10-21T17:56:49Z"
lastCommitAt: "2026-12-27T16:46:02Z"
lastReleaseAt: "2019-04-10T09:55:54Z"
status: "thriving"
tags: ["legacy_hero", "funded"]
healthScore: 96
undervaluedScore: 36
maintainers: ["renovate[bot]", "acburdine", "ErisDS"]
openGraphImageUrl: "https://opengraph.githubassets.com/5a925aa1e8b55c9b849b3878fba9a6ae3ffab30592008154f67ea2f007454fa3/TryGhost/express-hbs"
fundingLinks: ["GITHUB:https://github.com/TryGhost", "OPEN_COLLECTIVE:https://opencollective.com/ghost"]
---

# express-hbs

Express Handlebars template engine for Express apps, with nested layouts,
named content blocks, cached partials, i18n helpers, and asynchronous helpers.

`express-hbs` exposes Express-compatible view engine functions and a shared
Handlebars instance. It is used by apps that want Handlebars templates with
layout inheritance and block-style content regions while keeping the familiar
`app.engine()` integration.

## Requirements

- Node.js 22 or later
- the pinned pnpm version when working on this repository

## v2.0.0

Version 2 was a rewrite and cleanup, with no known breaking changes. Lots of bugs were fixed which may have subtly changed behaviour.

Full details: https://github.com/TryGhost/express-hbs/releases/tag/2.0.0

## v1.0.0 Breaking Changes

If you're upgrading from v0.8.4 to v1.0.0 there are some potentially breaking changes to be aware of:
