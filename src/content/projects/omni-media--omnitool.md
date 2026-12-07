---
repo: "omni-media/omnitool"
name: "omnitool"
description: "video processing tools"
readmeQualityOk: true
url: "https://github.com/omni-media/omnitool"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [97]
stars: 44
forks: 7
openIssues: 0
closedIssues: 0
watchers: 4
contributors: 2
recentReleases: 0
createdAt: "2024-05-25T22:57:22Z"
lastCommitAt: "2026-12-07T12:34:09Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 87
undervaluedScore: 46
maintainers: ["zenkyuv"]
openGraphImageUrl: "https://opengraph.githubassets.com/daf409ff1b5356c21a65d7772324db6c14e8b450931761d1300da0b8de4dc4a5/omni-media/omnitool"
---

# 🚧 Work In Progress

> **Note:** Omnitool is under development. Expect breaking changes, evolving APIs, and experimental features.

---

## ✅ What this library is

- API for building and rendering timelines in the browser
- Uses WebCodecs, Web Workers, and the File System Access API for export
- usage is currently JavaScript/TypeScript only, cli soon

## 🚀 Install

```bash
npm i @omnimedia/omnitool
```

## AI skill

Teach your AI agent to create and edit Omnitool timeline JSON:

```sh
npx skills add omni-media/omnitool
```

## 📦 Quick Start

#### Setup

Create a worker entry in your app:

```js
// driver.worker.js
import {setupDriverWorker} from "@omnimedia/omnitool/worker"

await setupDriverWorker()
```

Pass its browser-loadable URL to the Driver:

```ts
import {Driver, Omni, Datafile} from "@omnimedia/omnitool"

const driver = await Driver.setup({workerUrl: "/driver.worker.js"})
const omni = new Omni(driver)

const {clip} = await omni.load({
	clip: Datafile.make(file) // file is a File or Blob
})
```
