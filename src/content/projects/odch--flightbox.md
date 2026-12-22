---
repo: "odch/flightbox"
name: "flightbox"
description: "Fluganmeldung & Startliste für BAZL Statistik"
readmeQualityOk: true
url: "https://github.com/odch/flightbox"
language: "JavaScript"
languages: ["JavaScript", "TypeScript"]
languagePcts: [59, 41]
topics: ["firebase", "react", "redux", "sagas", "aviation", "styled-components"]
stars: 5
forks: 0
openIssues: 16
closedIssues: 91
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2015-11-18T10:45:35Z"
lastCommitAt: "2026-12-22T10:39:56Z"
lastReleaseAt: "2017-04-08T09:29:51Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 97
undervaluedScore: 75
maintainers: ["claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/1ce50f77a276ebbd106ac1955b5698c676f27f90851f247456b37fdc3434622f/odch/flightbox"
---

# open digital Flightbox

### Getting Started

#### Required Node Versions

Node Version for building the app: 22

Node Version for deploying to Firebase and for the cloud functions: 22

#### Start locally

```
$ npm install
$ npm start [--project={PROJECT_NAME}]
```

Then open [http://0.0.0.0:8080/webpack-dev-server/](http://0.0.0.0:8080/webpack-dev-server/) in your browser.

#### Parameters

* `project` (optional): Name of the project. There must a configuration file called `{PROJECT_NAME}.json` be available
                        in the `projects` directory. The default project is `lszt`.

### How to Test

```
$ npm test
```

The database rules (`firebase-rules-template.json`, built by
`tasks/processFirebaseRules.js`) lock the whole database for clients:
`.read` and `.write` are `false` at the root, and below it there are only
indexes (`.indexOn`): those of the functions' queries
(`functions/testing/databaseQueries.js` lists them) and three kept from
before that no query uses today (`/aircrafts` on `type`, `/aerodromes` on
`name`, `/messages` on `negativeTimestamp`). The app and every
other client go through the API of the functions, which reads and writes
with the Admin SDK.
