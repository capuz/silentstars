---
repo: "Statsify/statsify"
name: "statsify"
description: "A monorepo for the Statsify Discord Bot"
readmeQualityOk: true
url: "https://github.com/Statsify/statsify"
homepage: "https://statsify.net"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [92]
topics: ["hypixel", "discord-bot", "minecraft", "statsify", "discord", "statisfy", "hypixel-bot", "gaming-analytics", "leaderboards", "minecraft-bot"]
stars: 73
forks: 25
openIssues: 5
closedIssues: 54
watchers: 3
contributors: 15
recentReleases: 0
createdAt: "2022-01-14T02:09:48Z"
lastCommitAt: "2026-12-29T10:28:04Z"
lastReleaseAt: "2022-07-16T03:38:05Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 95
undervaluedScore: 54
maintainers: ["ugcodrr", "jacobk999", "renovate[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/447814152/14d10a01-6e95-43a0-adfe-458d976ccd23"
---

# Statsify
A Hypixel and Minecraft focused Discord Bot


## 💻 Developing
### ⚒️ Requirements
-   [`Node.js`]: For running code (`24.7.0`)
-   [`Rust`]: For skin rendering (`v1.89.0`)
-   [`Wasm Pack`]: For skin rendering on the web (`v0.12.1`)
-   [`pnpm`]: Installing packages and running scripts (`npm install -g pnpm`)
-   [`MongoDB`]: For Persistent data ([`Atlas`])
-   [`Redis`]: For Leaderboards ([`Redis Cloud`])
-   [`RediSearch`]: For Autocomplete *optional*
-   [`Hypixel API Key`]: For requesting Hypixel data, create an API Key on [developer.hypixel.net](https://developer.hypixel.net/dashboard)


### 🖼️ Assets
* Public assets for development are included in `assets/public`
* In addition, you must provide a 1.8.9 texture pack in the `assets/public/minecraft-textures/default`

### 🚀 Running
* The codebase is split into apps and packages
* Set up a `config.ts` file in the root of the project following the `config.schema.ts` file (copy paste it over and fill it in)
* Pull the git submodules (`git submodule update --init`)
* Use `pnpm build` to build all packages and apps,
* Use `pnpm build:watch` to watch files and build them while you code
* Use…
