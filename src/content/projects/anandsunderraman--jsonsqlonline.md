---
repo: "anandsunderraman/jsonsqlonline"
name: "jsonsqlonline"
description: "Querying JSON Objects online"
readmeQualityOk: true
url: "https://github.com/anandsunderraman/jsonsqlonline"
homepage: "http://anandsunderraman.github.io/jsonsqlonline"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [94]
topics: ["json", "sql"]
stars: 13
forks: 9
openIssues: 6
closedIssues: 5
watchers: 2
contributors: 5
recentReleases: 0
createdAt: "2014-11-08T04:43:59Z"
lastCommitAt: "2026-12-29T11:26:24Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 86
undervaluedScore: 44
maintainers: ["anandsunderraman"]
openGraphImageUrl: "https://opengraph.githubassets.com/85779f8f5b51dbaa802aad917c83fd6cd5ba279554fa57baa086ab2efad1d72f/anandsunderraman/jsonsqlonline"
discussionCount: 0
---

# jsonsqlonline
Querying JSON Objects online
http://anandsunderraman.github.io/jsonsqlonline
This is an online tool to query json objects.

For more details and screenshots on how to use this tool please read my blog http://jsonsqlonline.blogspot.com/2015/06/querying-json-objects-using-sqlish.html

Queries could look like:

1. Simple select query looks like

   ````
   select <key1>, <key2>, ..... <keyn> 
   from <json>
   ````
   Where key1, key2, .... keyn are keys in the json object

2. The json object could also be nested, which means the following query is also valid

   ````
   select <key1>, <key2>, ..... <keyn> 
   from <path.to.nested.json>
   ````
   Where key1, key2, .... keyn are keys in the json object located @ path.to.nested.json

TODO:

* Report issues on github
* Autocomplete using JSON schema
* Github actions

## Contribution Guide

This is a simple web app running on angular 1 and bootstrap

1. Fork the repo
2. Clone the repo
3. Paste the code into any simple web server
   ```
   python3 -m http.server
   ```
4. Open index.html and you are all set !!
5. View current unit tests at
   ```
   http://localhost:8000/lib/tests/jsTestRunner.html
   ```
