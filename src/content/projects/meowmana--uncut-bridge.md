---
repo: "meowmana/uncut-bridge"
name: "uncut-bridge"
description: "Wraps aistudio-api in OpenAI format so SillyTavern can show thinking; optional [防截断] (anti-truncation)"
originalDescription: "给 aistudio-api 套 OpenAI 格式，酒馆能看思考，可选 [防截断]"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/meowmana/uncut-bridge"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 14
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-21T05:31:22Z"
lastCommitAt: "2026-12-18T15:09:46Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 32
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/22e382d8d2e233ea82c8dbf38bf8da81880efab7fbe56feb9c389a27ed9e83c1/meowmana/uncut-bridge"
---

# uncut-bridge

Adds an OpenAI-format translation layer on top of [aistudio-api](https://github.com/DeconstructedCube/aistudio-api), so tavern plugins that only accept the OpenAI API (for example, ones that write summaries) can use it too.

- Uses only Python's standard library, in a single file; nothing to install
- Listens only on local `127.0.0.1:8765` and forwards to aistudio-api on local `127.0.0.1:8080`
- Keys are forwarded as-is; they are not stored or sent anywhere else
- All four safety settings are set to `BLOCK_NONE`
- Streaming requests (`stream: true`) use aistudio-api's streaming endpoint and output as content is generated
- While streaming, during the stretch before Google has produced any output, an empty chunk is sent every second.
