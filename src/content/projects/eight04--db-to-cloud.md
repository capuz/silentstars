---
repo: "eight04/db-to-cloud"
name: "db-to-cloud"
description: "Synchronize your database with a cloud drive i.e. Dropbox, Google Drive, OneDrive, Github, etc."
readmeQualityOk: true
url: "https://github.com/eight04/db-to-cloud"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
stars: 14
forks: 0
openIssues: 8
closedIssues: 12
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2019-09-18T02:24:08Z"
lastCommitAt: "2026-12-29T05:31:50Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 75
undervaluedScore: 42
maintainers: ["eight04", "CrazyWolf13"]
openGraphImageUrl: "https://opengraph.githubassets.com/8b8de7e16bf9fa626f8d5a608f1428598b94e28a8e964ec84ef7f8ee04df65b7/eight04/db-to-cloud"
---

db-to-cloud
===========

Synchronize your database with a cloud drive i.e. Dropbox, Google Drive, OneDrive, Github, etc.

To use this library, add following properties to the document:

* A unique ID. `Number` or `String`. Two objects are treated as the same document when they have the same ID. This is usually a UUID. The ID must be a valid filename.
* A revision tag. `Number` or `String`. If two objects have the same ID but different revision, the cloud needs to decide which should be kept and saved. For a simple use case, you can use a timestamp as the revision tag and always keep the latest object.

In following examples, we use `_id` and `_rev` as property names.

> **Note:** In PouchDB, `_rev` property is a random string which shouldn't be used as the revision tag in db-to-cloud. You may want to create a `_updated` property storing the timestamp of the last update.

Installation
------------

*npm*

```
npm install db-to-cloud
```

*unpkg*

```html

<script src="https://unpkg.com/db-to-cloud/dist/db-to-cloud.min.js"></script>
```

Usage
-----
