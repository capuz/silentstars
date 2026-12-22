---
repo: "stepanenko3/laravel-version"
name: "laravel-version"
description: "Laravel App Versioning"
readmeQualityOk: true
url: "https://github.com/stepanenko3/laravel-version"
language: "PHP"
languages: ["PHP"]
languagePcts: [100]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 10
recentReleases: 0
createdAt: "2022-04-13T08:44:20Z"
lastCommitAt: "2026-12-22T10:37:33Z"
lastReleaseAt: "2022-04-13T09:21:21Z"
status: "thriving"
tags: []
healthScore: 90
undervaluedScore: 35
maintainers: ["stepanenko3"]
openGraphImageUrl: "https://opengraph.githubassets.com/64698fba82a876cacd8209f33928687c2dc648452504f4e2031a7b8878dddd23/stepanenko3/laravel-version"
---

# Version

### Take control over your Laravel app version

> Original repository https://github.com/antonioribeiro/version

## Description

This package is a Laravel (12 and 13) utility which helps you keep and manage your application version, increment version numbers (major, minor, patch, commit), and can also use your last commit hash.

#### The end results of this package are:

- Print a version on a page.
- Print it in the console, via an Artisan command.

#### Full SemVer compatibility

This package is able to parse a SemVer version:

```
v2.0.1-alpha.1227
```

And translate it to be used as:

```
label: v
major: 2
minor: 0
patch: 1
prerelease: alpha
buildmetadata: 1227
commit: 49ffe2
```

You can use the format function to rewrite and show it in your app, for instance, as:

```
MyApp version 2.0.1 - alpha 1227 (commit 49ffe2)
```
