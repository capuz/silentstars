---
repo: "DroneDB/Hub"
name: "Hub"
description: "Web GUI for DroneDB"
readmeQualityOk: true
url: "https://github.com/DroneDB/Hub"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [88]
stars: 8
forks: 5
openIssues: 9
closedIssues: 56
watchers: 3
contributors: 2
recentReleases: 0
createdAt: "2020-12-11T18:45:28Z"
lastCommitAt: "2026-12-17T10:22:22Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "legacy_hero", "fork_magnet"]
healthScore: 97
undervaluedScore: 79
maintainers: ["HeDo88TH"]
openGraphImageUrl: "https://opengraph.githubassets.com/8f9adb7dcf5a53f38217854f2e436dae732e2c82370ddbf0f120f2cf15b04fea/DroneDB/Hub"
---

# Hub

JS Client Application for Registry

## Build

The project needs Node.js 20.19 or later (`engines` in `package.json`: the lint and test tools do not run on older versions). The Registry's CI builds with Node.js 24.

```bash
git clone https://github.com/DroneDB/Hub && cd Hub
npm install
npm run build
```

`npm run build:prod` builds the production bundle (minified, with the `.br` and `.gz` twins the Registry serves).

## Run

```bash
cd build
python -m http.server 8080
```

Open a web browser to http://localhost:8080

## License

The Hub is **source-available** under the [DroneDB Source-Available License 1.0](https://github.com/DroneDB/Hub/blob/HEAD/LICENSE.md).
