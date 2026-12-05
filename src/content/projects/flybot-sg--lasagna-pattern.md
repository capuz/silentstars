---
repo: "flybot-sg/lasagna-pattern"
name: "lasagna-pattern"
description: "Match data with your pattern"
readmeQualityOk: true
url: "https://github.com/flybot-sg/lasagna-pattern"
language: "Clojure"
languages: ["Clojure"]
languagePcts: [100]
stars: 16
forks: 0
openIssues: 0
closedIssues: 13
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-01-09T03:37:14Z"
lastCommitAt: "2026-12-05T12:24:18Z"
status: "thriving"
tags: []
healthScore: 84
undervaluedScore: 43
maintainers: ["chickendreanso", "robertluo", "skydread1"]
openGraphImageUrl: "https://opengraph.githubassets.com/9c7f8962a1405dd4ba4e5ca4c95d2a479321787c172d6bae84b8592759ce41a6/flybot-sg/lasagna-pattern"
---

# <img src="https://raw.githubusercontent.com/flybot-sg/lasagna-pattern/HEAD/examples/pull-playground/resources/public/favicon.svg" width="32" height="32" alt="Lasagna Pattern logo" style="vertical-align: middle;"> Lasagna Pattern

Three composable Clojure/ClojureScript libraries that replace REST routes, GraphQL resolvers, and controller functions with a single pull-based API. Your client sends an EDN pattern describing what it wants. Your server is a data structure, not a set of handlers.

*Why "lasagna"? Three layers that stack: **pattern** matches your data, **collection** stores it, **remote** sends it over the wire. One endpoint. No route table. No controller layer.*

## Rationale

Traditional data access requires writing custom traversal code for each query shape. This toolbox provides a **declarative pattern language** inspired by [Datomic pull](https://docs.datomic.com/query/query-pull.html), but designed for Clojure data:
