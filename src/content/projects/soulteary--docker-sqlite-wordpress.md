---
repo: "soulteary/docker-sqlite-wordpress"
name: "docker-sqlite-wordpress"
description: "WordPress with SQLite, ready to use out of the box."
readmeQualityOk: true
url: "https://github.com/soulteary/docker-sqlite-wordpress"
homepage: "https://soulteary.com/2026/08/08/wordpress-sqlite-docker-image-packaging-details-two-years-later.html"
language: "PHP"
languages: ["PHP"]
languagePcts: [77]
topics: ["wordpress", "wordpress-plugin"]
stars: 100
forks: 23
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2024-04-16T15:46:12Z"
lastCommitAt: "2027-01-01T11:41:45Z"
lastReleaseAt: "2027-01-01T11:31:13Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 96
undervaluedScore: 51
maintainers: ["soulteary"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/787479158/164adb8e-9f7a-450d-8acd-918f6b21283c"
---

# Docker SQLite WordPress

Run WordPress with SQLite in one container. The image builds on the
[official WordPress image](https://hub.docker.com/_/wordpress) and keeps the
site and its SQLite database in a single mounted directory by default.

[Quick start](#quick-start) · [Local debugging](#local-debugging-with-xdebug) ·
[Upgrades and backups](#volume-and-upgrade-notes) · [Changelog](https://github.com/soulteary/docker-sqlite-wordpress/blob/HEAD/CHANGELOG.md)

[**2027.01.01-r2**](https://github.com/soulteary/docker-sqlite-wordpress/releases/tag/2027.01.01-r2) adds an optional
[local Xdebug setup](#local-debugging-with-xdebug). The published images omit
Xdebug and keep WordPress 7.2.0, PHP 8.5/Apache and the SQLite drivers from
`2027.01.01-r1`. Upgrading from that revision requires no database migration.
