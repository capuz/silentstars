---
repo: "zkoss/ztltest"
name: "ztltest"
description: "A project for collecting ZK testing cases"
readmeQualityOk: true
url: "https://github.com/zkoss/ztltest"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
stars: 9
forks: 26
openIssues: 0
closedIssues: 0
watchers: 11
contributors: 33
recentReleases: 0
createdAt: "2011-10-25T01:43:23Z"
lastCommitAt: "2026-12-29T08:05:35Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "community_watch", "fork_magnet"]
healthScore: 80
undervaluedScore: 71
maintainers: ["peggypeng0426", "peaker-pxz", "hawkchen"]
openGraphImageUrl: "https://opengraph.githubassets.com/49a232fe94cd3128d685c98a2376a6ffa9ec8b35ae5d9d96466a28e451c91671/zkoss/ztltest"
---

# A project for collecting [ZK](http://www.zkoss.org/) test cases

These end-to-end tests are written with [Playwright](https://playwright.dev/). They run against `zktest`, a web
application in the [ZK repository](https://github.com/zkoss/zk).

The tests were first written in Scala, and later converted to TestCafe. Those versions are kept on their own branches:

- [ztl-scala](https://github.com/zkoss/ztltest/tree/ztl-scala): the Scala tests
- [ztl-testcafe](https://github.com/zkoss/ztltest/tree/ztl-testcafe): the TestCafe tests

## Setup

You need Node.js 20 or later. Check out this repository, then run these commands in its folder:

```bash
npm install
npx playwright install firefox webkit
```

## Starting zktest

Start `zktest` before you run the tests. It needs JDK 17.

1. Check out [zk](https://github.com/zkoss/zk) and `zkcml` (ZK's enterprise modules) into the same parent folder.
2. Run this in `zk/zktest`:

   ```bash
   ./gradlew appRun
   ```

## Running the tests

Run one test in one browser:

```bash
npx playwright test B70-ZK-2574 --project=firefox
```

Run a folder:

```bash
npx playwright test tests/test2/B70 --project=chrome
```
