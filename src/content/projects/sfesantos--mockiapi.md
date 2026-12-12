---
repo: "sfeSantos/mockiapi"
name: "mockiapi"
description: "A mock HTTP server in a single binary, with a web dashboard. Register REST, GraphQL and gRPC endpoints while it runs, or load them from a file or a Postman collection."
readmeQualityOk: true
url: "https://github.com/sfeSantos/mockiapi"
homepage: "https://sfesantos.github.io/mockiapi/"
language: "Rust"
languages: ["Rust"]
languagePcts: [83]
topics: ["api-mocking", "developer-tools", "graphql", "grpc", "mock-api", "mock-server", "postman", "rest-api", "rust", "testing"]
stars: 69
forks: 0
openIssues: 16
closedIssues: 25
watchers: 1
contributors: 1
recentReleases: 1
createdAt: "2025-03-22T20:47:24Z"
lastCommitAt: "2026-12-12T18:48:31Z"
lastReleaseAt: "2026-11-19T11:18:02Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "funded", "under_pressure"]
healthScore: 91
undervaluedScore: 47
maintainers: ["sfeSantos"]
openGraphImageUrl: "https://opengraph.githubassets.com/ad155c9b20c208fbef78afa19c3fdd5c4e80ec8e4ab52259f649147afbf466b2/sfeSantos/mockiapi"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/edufsantos4"]
discussionCount: 1
---

# mockiapi

mockiapi is a mock HTTP server. You tell it "when a request arrives at this path, answer with this JSON file", and it does. Your frontend, mobile app or integration test can then talk to `http://localhost:3001` while the real API is not ready or not reachable.

Endpoints are registered while the server is running, from a web dashboard or with `curl`, and nothing needs a restart. A set of endpoints can also be kept in a file, written by hand or exported from Postman, and loaded when the server starts.

For a short overview with a screenshot of the dashboard, see the [product page](https://sfesantos.github.io/mockiapi/). Its source is `docs/index.html`.

The bird in the icon is a mockingbird. A mockingbird copies the songs of other birds well enough to pass for them, and mockiapi does the same for an API: it answers the way the real one would, so the code calling it cannot tell the difference.

What an endpoint can do:
