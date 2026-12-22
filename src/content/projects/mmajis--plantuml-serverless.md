---
repo: "mmajis/plantuml-serverless"
name: "plantuml-serverless"
description: "Serverless PlantUML diagram rendering"
readmeQualityOk: true
url: "https://github.com/mmajis/plantuml-serverless"
language: "Java"
languages: ["Java", "TypeScript"]
languagePcts: [45, 32]
stars: 50
forks: 26
openIssues: 1
closedIssues: 9
watchers: 4
contributors: 6
recentReleases: 0
createdAt: "2016-10-01T21:58:05Z"
lastCommitAt: "2026-12-22T20:13:50Z"
lastReleaseAt: "2021-12-30T20:27:04Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 91
undervaluedScore: 57
maintainers: ["claude", "mmajis", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/d681f72f04510d042ff650d5ddfcbc5571b8a370e7cf21109b1784f52af360c5/mmajis/plantuml-serverless"
---

# Render PlantUML diagrams with AWS Lambda

A serverless UI + API to render [PlantUML](http://plantuml.com) diagrams.

## Drop in replacement for official PlantUML server

This can be used as a drop in replacement for scenarios
where http://www.plantuml.com/plantuml is used as a rendering endpoint. You can avoid sending the diagram source to a server outside your control and use an encrypted HTTPS endpoint for the diagram traffic.

This doesn't support everything the official PlantUML server does but should be good for most intents and purposes (PNG, SVG and TXT rendering).

For example, to have Visual Studio Code PlantUML plugin render using your own serverless deployment, set the following properties in vscode for the plugin: 

```json
    "plantuml.render": "PlantUMLServer",
    "plantuml.server": "https://your-endpoint-here"
```
