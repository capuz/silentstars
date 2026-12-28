---
repo: "f5devcentral/spa-demo-app"
name: "spa-demo-app"
description: "Single-page application demo leveraging Vue.js, Node.js and MongoDB"
readmeQualityOk: true
url: "https://github.com/f5devcentral/spa-demo-app"
language: "JavaScript"
languages: ["JavaScript", "TypeScript"]
languagePcts: [53, 32]
topics: ["spa", "nodejs", "vuejs", "demo-app"]
stars: 12
forks: 17
openIssues: 1
closedIssues: 14
watchers: 3
contributors: 9
recentReleases: 0
createdAt: "2021-02-25T13:42:39Z"
lastCommitAt: "2026-12-28T16:12:33Z"
lastReleaseAt: "2021-02-27T16:39:51Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 96
undervaluedScore: 81
maintainers: ["aknot242", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/690871034eb863a6572465715b1ff6991ec3b56cb46f3f41c243cd5a8f1f7bae/f5devcentral/spa-demo-app"
---

# Single-Page Application Demo

Aggregate test coverage for all components in this repo: [](https://coveralls.io/github/f5devcentral/spa-demo-app?branch=main)

This application demos a modern single-page application built on:

- Vue.js (front-end)
- Node.js (back-end)
- MongoDB (database)

This application was created to help train people on [NGINX](https://www.nginx.com/) and the [F5 Distributed Cloud Services](https://www.f5.com/cloud) capabilities. It is featured in the [Modern Apps Jumpstart Workshop](https://github.com/f5devcentral/modern_app_jumpstart_workshop).

## Components

### Frontend

Vue.JS application written in TypeScript that simulates a shopping cart application.

- Environment: Internet facing

### API

Node.JS application running on Express.JS that provides the primary API and access to the database.

- Environment: Internet facing

### Database

MongoDB database that stores information about the user and the products.  This database is seeded with user and product data on launch.

- Environment: Internal

### Recommendations

Node.JS microservice that will recommend products.

- Environment: Internet facing
