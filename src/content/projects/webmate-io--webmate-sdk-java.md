---
repo: "webmate-io/webmate-sdk-java"
name: "webmate-sdk-java"
description: "SDK for accessing webmate API with Java"
readmeQualityOk: true
url: "https://github.com/webmate-io/webmate-sdk-java"
language: "Java"
languages: ["Java"]
languagePcts: [100]
topics: ["webmate-sdk-java", "selenium", "webmate-api", "sdk", "java", "webmate", "test-automation", "webdriver"]
stars: 13
forks: 3
openIssues: 0
closedIssues: 0
watchers: 3
contributors: 16
recentReleases: 0
createdAt: "2017-09-03T22:48:16Z"
lastCommitAt: "2026-12-07T10:29:02Z"
lastReleaseAt: "2021-03-25T12:43:12Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 79
undervaluedScore: 43
maintainers: ["bkarthein", "aschlosser-tf", "mmirold"]
openGraphImageUrl: "https://opengraph.githubassets.com/e36d75308840e082242de3074121b94cd0fb832e8ba20b080fc5a39348774cce/webmate-io/webmate-sdk-java"
---

# webmate Java SDK <img src="https://avatars.githubusercontent.com/u/13346605" alt="webmate logo" width="28"/> 

The webmate SaaS test automation platform provides testing services for testers and developers of web applications.
This SDK contains wrapper code used to call the webmate API from Java applications.

The webmate Java SDK is still under development and maintained regularly.
This release provides wrappers for the following tasks:

* Perform state extraction in an existing browser session, e.g. one that has been created via Selenium.
* Execute a new JobRun in the webmate Job service, e.g. to start a Job comparing the layout of web pages in multiple browsers.
* There is a convenience builder for a BrowserSessionCrossbrowserAnalysis job that may be used to compare the layout of states / web pages from multiple Selenium sessions.
* There is a convenience builder for a BrowserSessionRegressionAnalysis job that may be used to compare the layout of states / web pages from multiple Selenium sessions.

For a complete list of recent changes, please refer to the [changelog](https://github.com/webmate-io/webmate-sdk-java/blob/HEAD/CHANGES.md).
