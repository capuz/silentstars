---
repo: "jeffpriz/vsts-release-web-test"
name: "vsts-release-web-test"
description: "TFS and VSTS release task to validate that a web app is available and running at the end of the release"
readmeQualityOk: true
url: "https://github.com/jeffpriz/vsts-release-web-test"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [86]
topics: ["vsts", "vsts-marketplace", "vsts-task"]
stars: 6
forks: 1
openIssues: 6
closedIssues: 11
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2018-02-21T15:04:50Z"
lastCommitAt: "2026-12-11T19:55:05Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 92
undervaluedScore: 69
maintainers: ["jeffpriz", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/5b1a1c06f9fa2698ed26967ac7128c7237ed5eba2d46e7e6a9accc7e92dcc295/jeffpriz/vsts-release-web-test"
discussionCount: 0
---

# VSTS Web Release Smoke Test
TFS and VSTS release task to validate that a web app is available and running after in the release.  Written in node, not powershell, so may run on non-windows based build agents.

## Functionality
This task will do a http or https Get call on a url, or a list of urls and check that it receives an expected return code.
You may place multiple URLs in a comma separated string in the URL input, this allows you to easily set up a check on multiple individual servers in a server farm when applicable.
You may also Specify a number of retries, so that if a given call fails when first called the task will attempt to retry the call.  This allows for applications where the first call may time out or otherwise fail due to any sort of server "spin up" or other issues, but you don't want to fail the release for those situations.

## Task versions
Existing pipelines can continue using `oneluckidevWebSmokeTest@1`. To opt in to version 2, change the task reference to `oneluckidevWebSmokeTest@2`; the initial version 2 uses the same inputs and behavior as version 1. The two versions are maintained independently.
