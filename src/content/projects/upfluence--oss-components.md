---
repo: "upfluence/oss-components"
name: "oss-components"
description: "Ember.js implementation of the Upfluence Component Library & Design System."
readmeQualityOk: true
url: "https://github.com/upfluence/oss-components"
homepage: "http://storybook.upfluence.co/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [69]
topics: ["ember-addon", "ember-cli", "emberjs", "framework", "ui-components", "component-library", "design-system"]
stars: 8
forks: 2
openIssues: 0
closedIssues: 9
watchers: 8
contributors: 20
recentReleases: 0
createdAt: "2017-02-12T13:28:48Z"
lastCommitAt: "2026-12-28T14:40:06Z"
lastReleaseAt: "2019-09-09T13:18:47Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 99
undervaluedScore: 74
maintainers: ["phndiaye", "JulienVannier66", "aprentout"]
openGraphImageUrl: "https://opengraph.githubassets.com/0f41bdadb9cb702be2bb83b9c2804347151c67b2cc28776c2d85e3837a6c0632/upfluence/oss-components"
---

[Compatibility](#compatibility) •
[Installation and styles](#installation-and-styles) •
[Development](#development) •
[Packaging and release](#packaging-and-release) •
[Storybook docs](#storybook-docs)

## Compatibility

- Ember.js v6.12 or above; classic apps also require ember-auto-import 2 and Webpack 5.
- Node.js v24 or above
- pnpm 10

Required peer dependencies: `ember-source` `^6.12.0`, `@glimmer/component` `^1.1.2 || ^2.0.0`, `@glimmer/tracking` `^1.1.2` and `ember-intl` `^6.4.0`.

Apps on Ember.js below 6.12 should stay on `3.x`.

## Installation and styles

Install `@upfluence/oss-components`. Import the umbrella stylesheet before application overrides:

```less
@import '@upfluence/oss-components/styles/oss-components.less';
```

The OSS styles import Bootstrap 3's LESS by bare name (`bootstrap/less/…`). Add `ossLessPaths()` to the app's LESS paths: pnpm keeps a package's dependencies next to it, not inside it, so the helper resolves Bootstrap from OSS's own location.

Classic apps (`ember-cli-build.js`):
