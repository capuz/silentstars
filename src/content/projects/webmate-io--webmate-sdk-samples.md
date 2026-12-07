---
repo: "webmate-io/webmate-sdk-samples"
name: "webmate-sdk-samples"
description: "Sample projects and tests that show the functionality of the webmate Java SDK."
readmeQualityOk: true
url: "https://github.com/webmate-io/webmate-sdk-samples"
language: "Java"
languages: ["Java"]
languagePcts: [99]
topics: ["sdk", "webmate-java-sdk", "webmate-api", "selenium", "webmate", "samples"]
stars: 11
forks: 0
openIssues: 0
closedIssues: 0
watchers: 3
contributors: 10
recentReleases: 0
createdAt: "2017-09-18T14:58:35Z"
lastCommitAt: "2026-12-07T10:29:03Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 65
undervaluedScore: 31
maintainers: ["bkarthein", "aschlosser-tf"]
openGraphImageUrl: "https://opengraph.githubassets.com/9b2bdf8f6446a17864c2cf30b16b52e7d5e2e0a4a6a4213652c99a311f39700f/webmate-io/webmate-sdk-samples"
---

# webmate Java SDK Samples <img src="https://avatars.githubusercontent.com/u/13346605" alt="webmate logo" width="28"/>

This repository contains examples of how to use the [webmate Java SDK](https://github.com/webmate-io/webmate-sdk-java).

## Usage

Use a webmate API key and a project UUID. Pass them as JVM system properties
in your IDE's test run configuration, or pass them to Maven when running an
individual sample.

```bash
mvn -q -Dtest=QueryDeployablesTest \
  -Dwm_sdk_sample_apikey="$WEBMATE_API_TOKEN" \
  -Dwm_sdk_sample_projectId="$WEBMATE_PROJECT_ID" test
```

Set `WEBMATE_API_TOKEN` and `WEBMATE_PROJECT_ID` in your shell before running
the command. For an on-premises installation, set the JVM properties
`wm_sdk_sample_api` and `wm_sdk_sample_selenium` to your API and Selenium
endpoints. The SaaS defaults are in [MyCredentials.java](https://github.com/webmate-io/webmate-sdk-samples/blob/HEAD/src/test/java/examples/MyCredentials.java).
