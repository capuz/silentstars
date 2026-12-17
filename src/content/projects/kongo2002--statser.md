---
repo: "kongo2002/statser"
name: "statser"
description: "distributed graphite-like metrics backend written in erlang"
readmeQualityOk: true
url: "https://github.com/kongo2002/statser"
language: "Erlang"
languages: ["Erlang"]
languagePcts: [92]
topics: ["graphite", "erlang", "metrics", "grafana", "carbon", "whisper", "statsd"]
stars: 8
forks: 2
openIssues: 0
closedIssues: 2
watchers: 3
contributors: 1
recentReleases: 0
createdAt: "2017-03-23T20:29:35Z"
lastCommitAt: "2026-12-17T22:53:37Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 82
undervaluedScore: 72
maintainers: ["kongo2002"]
openGraphImageUrl: "https://opengraph.githubassets.com/a2dace6a8a6353c8c68390915664ffbce2f410fdd96b581bdab75b736b07dafe/kongo2002/statser"
---

# statser

This project is a rework of the [graphite][graphite] stack in shape of an erlang
application.

> The project is still in beta state - work in progress but feel free to
> give it a shot!

## Motivation

[Graphite][graphite] is a fantastic piece or rather collection of software(s)
that's tough to 'replace' at all. Nonetheless there are a few points
that motivate me to tackle some parts of [graphite][graphite]'s feature set to
be solved in a distributed erlang-powered application.

- the fact that the "graphite stack" is spread across several applications
  (`whisper`, `carbon`, `graphite-web`) has some advantages for sure but
  complicates maintainability significantly

- as soon as you want/have to distribute graphite across multiple nodes there
  come more application parts into play (`carbon-relay`, `carbon-aggregator`)

- all of these applications are configured independently from each other and
  might get difficult to tune into sync at times

- *statser* will be built to replace basically all of the "server parts" into
  one single application which is supposed to be distributed more easily (erlang
  is basically built for this kind of thing)
