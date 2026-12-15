---
repo: "apache/pekko-http"
name: "pekko-http"
description: "The Streaming-first HTTP server/module of Apache Pekko"
readmeQualityOk: true
url: "https://github.com/apache/pekko-http"
homepage: "https://pekko.apache.org/"
language: "Scala"
languages: ["Scala"]
languagePcts: [89]
topics: ["http", "http-client", "http-server", "http2", "reactive", "streaming", "websocket", "pekko", "pekko-http"]
stars: 198
forks: 60
openIssues: 169
closedIssues: 135
watchers: 17
contributors: 336
recentReleases: 0
createdAt: "2022-10-31T08:43:27Z"
lastCommitAt: "2026-12-15T16:57:29Z"
status: "thriving"
tags: ["needs_contributors"]
healthScore: 88
undervaluedScore: 40
maintainers: ["He-Pin", "pjfanning", "dongxuwang"]
openGraphImageUrl: "https://opengraph.githubassets.com/31e0815d25d1ddb3153dfc146a625ecc5e5686ebc7535ec9ebb8dae9674fd85b/apache/pekko-http"
discussionCount: 9
---

# Apache Pekko HTTP

The Pekko HTTP modules implement a full server- and client-side HTTP stack on top
of pekko-actor and pekko-stream. It's not a web-framework but rather a more
general toolkit for providing and consuming HTTP-based services. While
interaction with a browser is of course also in scope it is not the primary
focus of Pekko HTTP.

Pekko HTTP is a fork of [Akka HTTP](https://github.com/akka/akka-http) 10.2.x release, prior to the Akka project's adoption of the Business Source License.

Pekko HTTP follows a rather open design and many times offers several different
API levels for "doing the same thing". You get to pick the API level of
abstraction that is most suitable for your application. This means that, if you
have trouble achieving something using a high-level API, there's a good chance
that you can get it done with a low-level API, which offers more flexibility but
might require you to write more application code.
