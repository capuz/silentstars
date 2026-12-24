---
repo: "ArunPrakashG/wordpress_client"
name: "wordpress_client"
description: "A powerful and easy-to-use WordPress REST API client for Dart & Flutter."
readmeQualityOk: true
url: "https://github.com/ArunPrakashG/wordpress_client"
language: "Dart"
languages: ["Dart"]
languagePcts: [99]
topics: ["dart", "dart-library", "flutter", "wordpress", "hacktoberfest", "hacktoberfest2021"]
stars: 37
forks: 17
openIssues: 1
closedIssues: 73
watchers: 1
contributors: 7
recentReleases: 0
createdAt: "2021-07-09T14:45:38Z"
lastCommitAt: "2026-12-24T12:32:24Z"
lastReleaseAt: "2024-05-07T16:54:09Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 88
undervaluedScore: 61
maintainers: ["ArunPrakashG"]
openGraphImageUrl: "https://opengraph.githubassets.com/cba5cf31008d0595225ce07ef937708104ee0060cac7e92cb8ddf8737ae09d45/ArunPrakashG/wordpress_client"
discussionCount: 3
---

## Features

- **Typed REST client** for 30+ endpoints (posts, pages, media, users, comments, taxonomies, blocks, templates, navigation, widgets, settings, themes, ...) with full CRUD. See [Supported REST Methods](https://github.com/ArunPrakashG/wordpress_client/wiki/Supported-REST-Methods).
- **Typed results**: `WordpressResponse<T>` is a success or a failure; failures classify into a sealed `WordpressFailure`.
- **Runs everywhere**: Dart VM, Flutter on every platform, and the web, including WebAssembly.
- **Works with the address people type**: `WordpressClient.connect('example.com')` finds the REST API, also in a sub-directory, with plain permalinks or with a renamed `wp-json`.
- **Self-hosted, WordPress.com and Jetpack** sites, and every site of a multisite network.
- **Auth**: Application Passwords (including the browser "authorize application" flow), JWT (two plugins), OAuth2 bearer tokens for WordPress.com, or your own `IAuthorization`. Credentials never follow the client to another origin.
- **Resilience**: opt-in retries with backoff and `Retry-After`.
