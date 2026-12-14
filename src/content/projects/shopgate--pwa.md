---
repo: "shopgate/pwa"
name: "pwa"
description: "Shopgate Connect PWA library"
readmeQualityOk: true
url: "https://github.com/shopgate/pwa"
homepage: "https://www.shopgate.com/de/plattform/"
language: "JavaScript"
languages: ["JavaScript", "TypeScript"]
languagePcts: [78, 22]
topics: ["pwa", "shopgate", "shopgate-pwa", "library", "javascript-library"]
stars: 13
forks: 7
openIssues: 0
closedIssues: 7
watchers: 5
contributors: 36
recentReleases: 0
createdAt: "2018-03-07T13:04:31Z"
lastCommitAt: "2026-12-14T09:27:46Z"
lastReleaseAt: "2018-03-23T12:58:57Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 99
undervaluedScore: 77
maintainers: ["fkloes", "AylinUenal", "patrick-scherer"]
openGraphImageUrl: "https://opengraph.githubassets.com/59a86140a28ce268cc86957752a1282c3598424e37f69d6318f2f2c47bd827f0/shopgate/pwa"
---

## Documentation

Check out our [documentation website](https://developer.shopgate.com/guides)!

## PWA 7 specialities
PWA 7 supports a special mode to run in browsers instead of the native app. Pipeline requests (that are an app concept originally) are transformed to AJAX requests which are send to a special proxy which is called "web bridge".

To enable the bridge, frontend needs to be started with a special environment parameter.

```shell
WEB_BRIDGE=1 sgconnect frontend start
```

## Type checking during development
The development server transpiles TypeScript without checking the types. To see type errors while developing, start the frontend with the `TYPE_CHECK` environment parameter.

```shell
TYPE_CHECK=1 sgconnect frontend start
```

The theme and every attached extension with a `frontend/tsconfig.json` are then checked on each change, with the TypeScript version that is installed there. The errors are printed to the terminal and don't stop the build.

To also see the errors in the browser, use the value `overlay`. An error then covers the app until it is fixed or the overlay is closed.

```shell
TYPE_CHECK=overlay sgconnect frontend start
```
