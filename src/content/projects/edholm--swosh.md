---
repo: "Edholm/swosh"
name: "swosh"
description: "Simple service that creates \"Swosh\" short links you can share with friends"
readmeQualityOk: true
url: "https://github.com/Edholm/swosh"
homepage: "https://swosh.me"
language: "Go"
languages: ["Go"]
languagePcts: [69]
stars: 8
forks: 4
openIssues: 0
closedIssues: 11
watchers: 0
contributors: 3
recentReleases: 6
createdAt: "2017-04-06T19:59:27Z"
lastCommitAt: "2026-12-29T08:03:46Z"
lastReleaseAt: "2026-10-29T20:20:48Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "release_machine"]
healthScore: 95
undervaluedScore: 96
maintainers: ["Edholm", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/ea58b0a4b32c8943cb1663e848fd3d4966b369dc18df646f984372a1a9f1ff07/Edholm/swosh"
---

# Swosh.me 

Used for creating short links that you can send to your friends, thus allowing them to easily launch Swish with your preset information.

This is useful since https:// links are almost universally clickable.

Swosh is a Go service backed by PostgreSQL. `swosh serve` applies the database migrations
and serves the public site: `POST /api/create`, the start page, the `/{id}` preview,
`/{id}/redir` and `/{id}/qr`. Expired links are deleted in the background. `/health` and
`/prometheus` are on the actuator port.

A client that opens too many links that don't exist gets a `429` for every link: 60 in a
row are fine, then one more per minute. Behind a reverse proxy, that needs the proxy to
connect from a private address and to append the client's address to `X-Forwarded-For`,
which Caddy does by default. Clients whose address is private or unknown are not limited.

Admins log in at `/login` (or with HTTP Basic) and manage links at `/admin`. That needs
`ROLE_ADMIN`; editing and duplicating need `UPDATE` and deleting `DELETE`. Logins are signed cookies,
valid for 12 hours.
