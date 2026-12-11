---
repo: "simonw/datasette-graphql"
name: "datasette-graphql"
description: "Datasette plugin providing an automatic GraphQL API for your SQLite databases"
readmeQualityOk: true
url: "https://github.com/simonw/datasette-graphql"
homepage: "https://datasette-graphql-demo.datasette.io/"
language: "Python"
languages: ["Python"]
languagePcts: [96]
topics: ["datasette", "datasette-plugin", "datasette-io", "graphql", "sqlite"]
stars: 113
forks: 8
openIssues: 4
closedIssues: 87
watchers: 3
contributors: 2
recentReleases: 0
createdAt: "2020-08-02T03:31:58Z"
lastCommitAt: "2026-12-11T19:59:37Z"
lastReleaseAt: "2020-08-06T15:24:28Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "funded"]
healthScore: 96
undervaluedScore: 36
maintainers: ["simonw"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/284383265/1fcf2600-3af5-11eb-87be-2779779582c3"
fundingLinks: ["GITHUB:https://github.com/simonw"]
---

# datasette-graphql

**Datasette plugin providing an automatic GraphQL API for your SQLite databases**

Read more about this project: [GraphQL in Datasette with the new datasette-graphql plugin](https://simonwillison.net/2020/Aug/7/datasette-graphql/)

Try out a [live demo in Datasette Lite](https://lite.datasette.io/?install=simonw/datasette-graphql@main&url=https://gist.githubusercontent.com/simonw/77d1a7cdb8df33e32b5f7fcd9c31405d/raw/github.db#/graphql/github?query=%7B%0A%20%20issues%28search%3A%20%22filter%22%2C%20sort_desc%3A%20comments%2C%20first%3A%2010%29%20%7B%0A%20%20%20%20totalCount%0A%20%20%20%20nodes%20%7B%0A%20%20%20%20%20%20number%0A%20%20%20%20%20%20title%0A%20%20%20%20%20%20comments%0A%20%20%20%20%20%20user%20%7B%0A%20%20%20%20%20%20%20%20login%0A%20%20%20%20%20%20%20%20html_url%0A%20%20%20%20%20%20%7D%0A%20%20%20%20%7D%0A%20%20%7D%0A%7D), running against a database of this repository's own GitHub issues, commits and stargazers.
