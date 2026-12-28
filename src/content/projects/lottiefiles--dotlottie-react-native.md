---
repo: "LottieFiles/dotlottie-react-native"
name: "dotlottie-react-native"
description: "Official LottieFiles player for Lottie & dotLottie in React Native. Expo-ready, New Architecture support, iOS/Android/Web."
readmeQualityOk: true
url: "https://github.com/LottieFiles/dotlottie-react-native"
homepage: "https://lottiefiles.com/dotlottie"
language: "TypeScript"
languages: ["TypeScript", "Kotlin", "Swift"]
languagePcts: [41, 26, 21]
topics: ["dotlottie", "lottie", "lottie-android", "lottie-ios", "lottie-react-native", "react-native", "android", "animation", "animation-library", "expo"]
stars: 52
forks: 12
openIssues: 4
closedIssues: 20
watchers: 4
contributors: 10
recentReleases: 0
createdAt: "2024-08-05T15:00:47Z"
lastCommitAt: "2026-12-28T14:32:06Z"
lastReleaseAt: "2026-03-31T03:28:14Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 70
undervaluedScore: 34
maintainers: ["theashraf", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/de6ba4fb2acf6b33549b8be9493b32b71b3afd4582bae58750e6544cfc071bc8/LottieFiles/dotlottie-react-native"
---

<img
    src="https://lottie.host/efe1eb25-5273-4f3f-b738-b83ddf25e721/YlQbabUaOf.svg"
    alt="dotLottie React Native"
    width="300"
  />

> **Tip**
>
> Looking for animations to use with this player? Browse **[100,000+ free Lottie animations](https://lottiefiles.com/free-animations?utm_source=npm&utm_medium=readme)** and grab any of them as `.lottie` or `.json`, or create your own with [Lottie Creator](https://lottiefiles.com/lottie-creator?utm_source=npm&utm_medium=readme).

Lottie & dotLottie component for React Native ([iOS](https://github.com/LottieFiles/dotlottie-ios/), [Android](https://github.com/LottieFiles/dotlottie-android/), and [Web](https://github.com/LottieFiles/dotlottie-web))

## Installation

### npm

```sh
npm install @lottiefiles/dotlottie-react-native
```

### yarn

```sh
yarn add @lottiefiles/dotlottie-react-native
```

### Pod Installation (iOS)

To support iOS 15.4, ensure your `Podfile` specifies the platform version:

```ruby
platform :ios, '15.4'
```

The iOS player, `LottieFiles-dotLottie-iOS`, is installed from its git tag, because CocoaPods trunk no longer accepts new versions. Load the helper this package ships and call it inside your app target:
