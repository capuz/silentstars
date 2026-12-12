---
repo: "SectionTN/react-native-flume"
name: "react-native-flume"
description: "Native list for React Native with worklet cells"
readmeQualityOk: true
url: "https://github.com/SectionTN/react-native-flume"
language: "TypeScript"
languages: ["TypeScript", "C++", "Kotlin"]
languagePcts: [31, 30, 25]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-10-20T21:50:06Z"
lastCommitAt: "2026-12-12T21:26:04Z"
lastReleaseAt: "2026-11-16T22:54:33Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 50
maintainers: ["SectionTN"]
openGraphImageUrl: "https://opengraph.githubassets.com/ddb33f94daabdfb2ff43cdad27dc9266baf3a068e8bdcff14d00b6fee025eb3d/SectionTN/react-native-flume"
---

# `react-native-flume`

A native list for React Native. It's built on RecyclerView on Android and UICollectionView on iOS.

## Features

- Rows built on the UI thread from a worklet
- React rows through `renderItem`, or through `reactCells` next to worklet rows
- Most of FlatList's props, events and ref methods, under the same names ([migrating](#migrating-from-flatlist))
- Grids, sticky headers, inverted lists and separators
- Keeps the visible rows in place when items load above them
- Pull to refresh, viewability and end reached events

## Installation

```sh
npm install react-native-flume react-native-worklets
cd ios && pod install
```

Apps that use React Native's Swift Package Manager integration skip `pod install`, since Flume ships its own `Package.swift`. That path needs React Native 0.88+ and react-native-worklets 0.13+.

Add the worklets plugin to `babel.config.js`. Expo adds it for you.

```js title="babel.config.js"
module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: ['react-native-worklets/plugin'],
};
```

Requirements:
