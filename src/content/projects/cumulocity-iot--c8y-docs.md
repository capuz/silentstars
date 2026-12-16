---
repo: "Cumulocity-IoT/c8y-docs"
name: "c8y-docs"
description: "User and developer documentation for Cumulocity"
readmeQualityOk: true
url: "https://github.com/Cumulocity-IoT/c8y-docs"
homepage: "https://cumulocity.com/docs/"
language: "SCSS"
languages: ["SCSS", "HTML"]
languagePcts: [44, 40]
topics: ["cumulocity-iot", "iot-analytics", "cumulocity-documentation", "hugo"]
stars: 19
forks: 28
openIssues: 17
closedIssues: 186
watchers: 7
contributors: 195
recentReleases: 0
createdAt: "2021-06-23T11:46:11Z"
lastCommitAt: "2026-12-16T09:09:34Z"
lastReleaseAt: "2024-07-17T14:10:16Z"
status: "thriving"
tags: ["legacy_hero", "fork_magnet"]
healthScore: 98
undervaluedScore: 76
maintainers: ["BeateRixen", "c8y-ui-change-log-publisher[bot]", "pawel-rynarzewski-c8y"]
openGraphImageUrl: "https://opengraph.githubassets.com/81a9e7d94e8ac09d796628439d4f2f94181380c792b3946e53e9321ac66a5265/Cumulocity-IoT/c8y-docs"
---

# Cumulocity documentation website

<https://cumulocity.com/guides> - releases 10.18 and older
<https://cumulocity.com/docs> - CD and yearly releases

**Built with [Hugo](https://gohugo.io/)** (extended edition, in the version that `HUGO_VERSION` in `.github/workflows/pull-request.yml` sets)

## Development environment

- Clone the repository.
- Install Hugo by using snap `snap install hugo --channel=extended`.
- If your Hugo build is not the extended edition (for example, recent Homebrew builds), install Dart Sass as well: `brew install dart-sass`.
- Open a terminal window in the project directory and type `hugo server`. Specify the subdirectory that contains your content, for example http://localhost:1313/guides/users-guide/. Specifying only http://localhost:1313/guides results in a 404 error.

Details are described in the "How to contribute to the Cumulocity documentation" process document. Contact the Cumulocity documentation team for access.

## Structure for /guides (for releases 10.18 and older)

The Cumulocity documentation website architecture has the following structure:
