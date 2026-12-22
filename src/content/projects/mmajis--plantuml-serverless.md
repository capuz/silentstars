---
repo: "mmajis/plantuml-serverless"
name: "plantuml-serverless"
description: "Serverless PlantUML diagram rendering"
readmeQualityOk: true
url: "https://github.com/mmajis/plantuml-serverless"
language: "HTML"
languages: ["HTML", "Java"]
languagePcts: [66, 30]
stars: 50
forks: 26
openIssues: 1
closedIssues: 9
watchers: 4
contributors: 6
recentReleases: 0
createdAt: "2016-10-01T21:58:05Z"
lastCommitAt: "2026-12-22T10:38:46Z"
lastReleaseAt: "2021-12-30T20:27:04Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 86
undervaluedScore: 42
maintainers: ["claude", "mmajis"]
openGraphImageUrl: "https://opengraph.githubassets.com/ba6a9ff9c3c43fe89e8ad251d3c7ddec08b1313cf47c9f3df689edd7920ba1f5/mmajis/plantuml-serverless"
---

# Render PlantUML diagrams with AWS Lambda

A serverless UI + API to render [PlantUML](http://plantuml.com) diagrams.

> **Warning**
>
> **Releases up to v0.3.1 are unmaintained and insecure.** They are built on an old version of PlantUML with
> known vulnerabilities, such as server-side request forgery (SSRF) and reading files and environment variables
> (including AWS credentials) from the server they run on. Don't deploy them.
> The current code (version 1.0.0, not tagged yet) fixes this: latest PlantUML in its sandbox security profile,
> current dependencies, Java 25 and AWS SAM. See [CHANGELOG.md](https://github.com/mmajis/plantuml-serverless/blob/HEAD/CHANGELOG.md) for what changed.

## Drop in replacement for official PlantUML server

This can be used as a drop in replacement for scenarios
where http://www.plantuml.com/plantuml is used as a rendering endpoint. You can avoid sending the diagram source to a server outside your control and use an encrypted HTTPS endpoint for the diagram traffic.

This doesn't support everything the official PlantUML server does but should be good for most intents and purposes (PNG, SVG and TXT rendering).
