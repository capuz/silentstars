---
repo: "Yosorable/minip"
name: "minip"
description: "Build native-like applications easily."
readmeQualityOk: true
url: "https://github.com/Yosorable/minip"
language: "Swift"
languages: ["Swift"]
languagePcts: [74]
topics: ["miniapp", "miniprogram"]
stars: 10
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2023-07-16T14:40:06Z"
lastCommitAt: "2026-12-07T12:33:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 69
undervaluedScore: 38
maintainers: ["Yosorable"]
openGraphImageUrl: "https://opengraph.githubassets.com/0b5d91fc1dae5ad135f6b0598c57fca3190fc55a561b1ebacb1ee8edd1c9fc5e/Yosorable/minip"
---

# Minip

Minip is an app that allows you to run frontend applications on your phone, giving them a native app-like experience. You can interact with native features via a JavaScript bridge.

## Project Structure

- `ios/` — iOS app
- `packages/bridge/` — JavaScript SDK and the app's injected bridge runtime ([npm](https://www.npmjs.com/package/minip-bridge))
- `packages/create-minip/` — Project creator using official Vite frontend templates
- `packages/vite-plugin-minip/` — Vite plugin for native app development, installation ZIPs, and QR codes
- `packages/demo/` — Demo mini app

## Demo

Scan this QR code using the Minip App to install the demo:

### Screenshots

|                                |                                |                                |
| ------------------------------ | ------------------------------ | ------------------------------ |
|  |  |  |

## Create a Mini App

Use Node.js 20.19+ or 22.12+:

```bash
npm create minip@latest my-app
cd my-app
npm run dev
```
