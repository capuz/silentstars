---
repo: "dailydotdev/android"
name: "android"
description: "daily.dev Android application"
readmeQualityOk: true
url: "https://github.com/dailydotdev/android"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [96]
stars: 13
forks: 4
openIssues: 2
closedIssues: 0
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2021-06-15T14:48:43Z"
lastCommitAt: "2026-12-29T08:05:48Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 51
undervaluedScore: 31
maintainers: ["idoshamun", "nimrodkra"]
openGraphImageUrl: "https://opengraph.githubassets.com/83da0f0b0ea0eb69381bab9098f5471feb7522e3cc8994bda6930c8f373ecd29/dailydotdev/android"
---

A small Kotlin app around [the webapp](https://daily.dev/). The pages are the webapp's; the app adds what a browser cannot: articles that open behind the post, native Google sign-in, push notifications, links, sharing and downloads.

## Getting started

You need JDK 17 or later and the Android SDK (API 36).

1. Put `google-services.json` in `app/`. Download it from the Firebase console, project settings, `dev.daily`. It is not in the repo.
2. Open the project in Android Studio, or run:

```
./gradlew :app:installDebug
```

A debug build opens https://daily.dev. To run it against another webapp:

```
./gradlew :app:installDebug -PbaseUrl=https://app.local.fylla.dev:5002/
```

Debug builds trust certificates installed on the device, so a local webapp can use its own.

### Checks

```
./gradlew :app:testDebugUnitTest :app:lintDebug
./gradlew :shared:testDebugUnitTest :wear:testDebugUnitTest :wear:lintDebug
```

## How the page and the app talk

`res/raw/bridge.js` puts `window.DailyAndroid` on our own pages, never on an article's. The webapp side is `packages/shared/src/lib/nativeBridge.ts` in the `apps` repo.
