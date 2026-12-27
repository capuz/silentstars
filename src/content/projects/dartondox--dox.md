---
repo: "dartondox/dox"
name: "dox"
description: "Fast Dart web framework for backend developers. 5x faster than dart built-in server and with batteries included."
readmeQualityOk: true
url: "https://github.com/dartondox/dox"
homepage: "https://dartondox.dev"
language: "Dart"
languages: ["Dart"]
languagePcts: [95]
topics: ["dart-backend", "dart-framework", "dart-http", "dart-web", "dart-orm", "dart-websocket", "dartondox", "fast-dart-framework"]
stars: 76
forks: 5
openIssues: 1
closedIssues: 8
watchers: 3
contributors: 4
recentReleases: 10
createdAt: "2023-05-02T15:25:02Z"
lastCommitAt: "2026-12-27T12:47:37Z"
lastReleaseAt: "2026-11-01T04:17:56Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 98
undervaluedScore: 56
maintainers: ["mydoxie", "dependabot[bot]", "necessarylion"]
openGraphImageUrl: "https://opengraph.githubassets.com/82b60ada07db3056a1e1193e94c664f28b7a9b84f11bd99912a81318e2317276/dartondox/dox"
fundingLinks: ["GITHUB:https://github.com/necessarylion"]
discussionCount: 1
---

**Everything your Dart backend needs.**

Build your whole backend in Dart: a REST API, a full-stack web app,
or a real-time service.

Dox gives you what a real app needs in one framework: routes, database
models, input checks, login, background jobs, emails, file uploads and
WebSockets. You write your features. You do not glue ten packages together.

It is also fast. [HttpArena](https://http-arena.com), a public benchmark,
measures Dox with Bun, Rust, Go and Node.js frameworks. See
[Performance](#performance).
When you are ready to ship, `dox build` gives you one native binary to deploy.

[Documentation](https://dartondox.dev) · [Tutorial](https://dartondox.dev/tutorial/) · [Blog](https://dartondox.dev/blog/)

## Quick start

You need [Dart](https://dart.dev/get-dart) 3.13 or newer. The starter
project uses SQLite, so there is no database to install.

```bash
dart pub global activate dox   # install the CLI
dox create my_app              # download the starter project
cd my_app
dart pub get
dox s                          # start the server on port 3000
```

```bash
curl localhost:3000/ping       # pong
```
