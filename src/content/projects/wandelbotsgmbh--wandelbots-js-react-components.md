---
repo: "wandelbotsgmbh/wandelbots-js-react-components"
name: "wandelbots-js-react-components"
description: "React UI component library for building apps on Wandelbots Platform"
readmeQualityOk: true
url: "https://github.com/wandelbotsgmbh/wandelbots-js-react-components"
homepage: "https://wandelbotsgmbh.github.io/wandelbots-js-react-components"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["react", "wandelbots", "react-three-fiber"]
stars: 14
forks: 4
openIssues: 0
closedIssues: 1
watchers: 9
contributors: 25
recentReleases: 0
createdAt: "2024-07-03T14:19:27Z"
lastCommitAt: "2026-12-16T16:42:16Z"
lastReleaseAt: "2024-08-01T14:08:35Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 93
undervaluedScore: 50
maintainers: ["Strieglitz", "wandeljan", "temmuz"]
openGraphImageUrl: "https://opengraph.githubassets.com/ed75de3e5a9de3c361d6f21f17fc6e1af928a3078c9209daae8de572951c1d0d/wandelbotsgmbh/wandelbots-js-react-components"
---

# @wandelbots/wandelbots-js-react-components

React UI components for robotics applications on the [Wandelbots NOVA platform](https://www.wandelbots.com/).

The library contains robotics parts (jogging, a 3D view of the robot, the safety state) and the logic that connects them to a NOVA instance. All styles come from the Nova Design System ([`@wandelbots/mui`](https://www.npmjs.com/package/@wandelbots/mui)): the parts use the MUI theme of the app. Built with TypeScript, MUI, React Three Fiber and MobX.

To see the parts on a NOVA instance, start the [playground](#playground).

## Install

```bash
pnpm add @wandelbots/wandelbots-js-react-components \
 react react-dom \
 @mui/material @mui/icons-material @emotion/react @emotion/styled \
 @wandelbots/mui mobx mobx-react-lite
```

An app without the library's UI, which takes only `/session`, installs the library and `mobx` (see [Peer dependencies](#peer-dependencies)).

The 3D parts need three.js and React Three Fiber in addition. `/core` has the parts without 3D:

```typescript
import {
  JoggingButtons,
  SafetyBar,
} from "@wandelbots/wandelbots-js-react-components/core"
```
