---
repo: "hndrs/gradle-git-properties-plugin"
name: "gradle-git-properties-plugin"
description: "Gradle Git Properties Plugin with configuration-cache support"
readmeQualityOk: true
url: "https://github.com/hndrs/gradle-git-properties-plugin"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [100]
topics: ["git", "gradle", "gradle-build", "gradle-cache", "gradle-configurations", "gradle-kotlin", "gradle-plugin", "kotlin", "spring-boot", "configuration-cache"]
stars: 14
forks: 0
openIssues: 3
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2023-05-21T11:37:46Z"
lastCommitAt: "2026-12-22T10:36:49Z"
lastReleaseAt: "2023-05-27T11:42:04Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 80
undervaluedScore: 36
maintainers: ["MarvinSchramm"]
openGraphImageUrl: "https://opengraph.githubassets.com/d2c45d17ea7f74d230004938c00c6692ddbb8fbf9263ca9bf4d38927a2a09af3/hndrs/gradle-git-properties-plugin"
fundingLinks: ["GITHUB:https://github.com/MarvinSchramm", "CUSTOM:https://www.paypal.me/marvinschramm"]
---

Find the exact commit behind a running JVM application. The plugin generates
`git.properties` from your checkout and packages it in your JAR.

- [Choose which properties to publish](#select-git-properties), from a single commit ID to the full set of [available properties](#available-properties).
- [Use Git metadata in Gradle tasks](#use-git-metadata-in-gradle-tasks).
- [Identify the closest tag](#tags-and-commit-descriptions) and count the commits since that release.
- [Detect the branch on CI](#branch-detection-on-ci), even when the checkout has a detached HEAD.
- [Reuse Gradle’s caches](#gradle-caching) and [keep metadata off the test classpath](#package-metadata-only-in-the-jar).

> **2.0.0 is unreleased.** [Try the sample](#try-the-sample) to use it locally.
> For the published version, see the [1.0.0 README](https://github.com/hndrs/gradle-git-properties-plugin/blob/v1.0.0/README.md).
> Upgrading an existing build? See the [migration guide](https://github.com/hndrs/gradle-git-properties-plugin/blob/HEAD/docs/migration.md).

## Quick start

Add the plugin to your application's `build.gradle.kts`.
