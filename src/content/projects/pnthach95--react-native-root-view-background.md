---
repo: "pnthach95/react-native-root-view-background"
name: "react-native-root-view-background"
description: "Set background color of root view for react native"
readmeQualityOk: true
url: "https://github.com/pnthach95/react-native-root-view-background"
language: "TypeScript"
languages: ["TypeScript", "Shell"]
languagePcts: [35, 30]
topics: ["react-native"]
stars: 57
forks: 1
openIssues: 0
closedIssues: 5
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2020-12-11T07:17:07Z"
lastCommitAt: "2026-12-16T02:11:05Z"
lastReleaseAt: "2024-10-26T13:25:42Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 88
undervaluedScore: 33
maintainers: ["pnthach95"]
openGraphImageUrl: "https://opengraph.githubassets.com/dfd82cedcb7bfd289190f1f549ba44ab0fbbda958702656d84c0bf57cbd08ef5/pnthach95/react-native-root-view-background"
---

# React Native Root View Background

Original: https://github.com/johniak/react-native-root-view-background

Remake to support React Native latest version.

Set background color of root view to fix white flash when using dark theme and navigating with React Navigation. Read more in `example`.

## After

## Before

## Installation

```bash
npm i @pnthach95/react-native-root-view-background --save
```

or

```bash
yarn add @pnthach95/react-native-root-view-background
```

Don't forget going into the `ios` directory to execute a `pod install` (or `npx react-native spm update` if your app uses Swift Package Manager).

> **Note**
>
> From v2, old arch is not supported

> **Note**
>
> New arch supported since v1.4.8
>
> If latest version doesn't work, try v1.4.3

## Usage

```js
import {setRootViewBackgroundColor} from '@pnthach95/react-native-root-view-background';

const Main = () => {
  useEffect(() => {
    setRootViewBackgroundColor('#ccc');
  }, []);
};
```

## For Expo users:

They have [SystemUI](https://docs.expo.dev/versions/latest/sdk/system-ui/) which is similar to this package
