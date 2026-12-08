---
repo: "langri-sha/screeps-webpack-plugin"
name: "screeps-webpack-plugin"
description: "Webpack plugin that bundles and pushes your AI code to Screeps servers"
readmeQualityOk: true
url: "https://github.com/langri-sha/screeps-webpack-plugin"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [91]
topics: ["screeps", "webpack", "webpack-plugin"]
stars: 5
forks: 3
openIssues: 4
closedIssues: 36
watchers: 1
contributors: 4
recentReleases: 3
createdAt: "2016-11-11T10:04:23Z"
lastCommitAt: "2026-12-08T17:58:48Z"
lastReleaseAt: "2026-11-11T23:35:35Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 97
undervaluedScore: 96
maintainers: ["renovate[bot]", "mal-the-kron[bot]", "langri-sha"]
openGraphImageUrl: "https://opengraph.githubassets.com/dd2976315f9c6809553795c2cc1d0e67b4c046827f4a5128d596468a2b2eca05/langri-sha/screeps-webpack-plugin"
discussionCount: 0
---

# screeps-webpack-plugin

Bundle and push your AI to Screeps servers!

For the official server, create an
[authentication token](https://docs.screeps.com/auth-tokens.html) with
permission to upload code. Supply it through the environment when deploying.

On private servers, make sure you have
[authorization enabled](https://github.com/screepsmods/screepsmod-auth) and that
the administrator has created your account.

## Installation

```sh
npm install --save-dev screeps-webpack-plugin webpack webpack-cli
```

The package requires Node.js 24.22.1 or later and webpack 5. It supports ES
module imports and CommonJS `require()`.

## Usage

Create `src/main.js` with the loop Screeps calls each tick:

```js
export function loop() {
  console.log(`Current tick: ${Game.time}`)
}
```

Use an ES module configuration in `webpack.config.mjs`. The plugin requires
`target: 'node'`. Screeps expects an output module named `main`; the `commonjs2`
library type exposes the loop through the exports it expects.
