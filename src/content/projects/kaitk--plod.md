---
repo: "kaitk/plod"
name: "plod"
description: "A REST framework for Goose, on goose-http: Actix-style scopes, extractors and middleware, with an OpenAPI 3.1 generator. Takes its time, not yours. Mascot: Ari, a banana slug (genus Ariolimax)."
readmeQualityOk: true
url: "https://github.com/kaitk/plod"
language: "Goose"
languages: ["Goose"]
languagePcts: [68]
topics: ["goose", "http", "openapi", "rest", "rest-api", "web-framework", "goose-lang", "http-server", "middleware", "openapi-generator"]
stars: 30
forks: 3
openIssues: 1
closedIssues: 1
watchers: 2
contributors: 1
recentReleases: 10
createdAt: "2026-10-13T15:28:33Z"
lastCommitAt: "2026-12-22T20:21:06Z"
lastReleaseAt: "2026-10-22T21:01:54Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 80
undervaluedScore: 41
maintainers: ["kaitk"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1417350691/59a8f362-39f1-45ed-84b7-72fb58969871"
---

# Plod

*Takes its time, not yours.*

Plod is a REST framework for [Goose](https://github.com/aardappel/goose), built on
[goose-http](https://github.com/kaitk/goose-http). It follows Actix's model, adapted to
Goose, with no overhead over a hand-written router wherever the language allows.
An optional generator writes types, JSON readers and writers, and a router from an
OpenAPI document. Its mascot is Ari (genus [Ariolimax](https://en.wikipedia.org/wiki/Banana_slug)), a banana slug.

**The API isn't final.** Goose is still evolving, and Plod follows it: a feature such as
the [proposed coroutines](https://github.com/bitspittle/goose/blob/suspend-fn-proposal/docs/design/suspend_fn.md)
could change how routes are written. Larger redesigns like that will come together, in
a major version.

Plod is ready to try out and build prototypes with, but not yet for production: the
batteries a production service needs, such as database integration, are still to come.
