---
repo: "rasa/scoops"
name: "scoops"
description: "📦 A bucket of tasty scoop flavored apps."
readmeQualityOk: true
url: "https://github.com/rasa/scoops"
homepage: "https://scoop.sh/"
language: "Python"
languages: ["Python", "PowerShell"]
languagePcts: [75, 23]
topics: ["scoop-bucket", "scoop-apps", "scoop", "bucket", "windows", "installer"]
stars: 88
forks: 16
openIssues: 9
closedIssues: 31
watchers: 4
contributors: 12
recentReleases: 0
createdAt: "2016-11-28T18:08:58Z"
lastCommitAt: "2026-12-16T01:00:15Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "funded"]
healthScore: 93
undervaluedScore: 49
maintainers: ["rasa", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/480482ea12ff56ea9b248b651d9698d619a0bf2c3b412dafc241208c82ead307/rasa/scoops"
fundingLinks: ["PATREON:https://patreon.com/rosssmithii"]
discussionCount: 0
---

# scoops

Custom scoop packages.

wfc is the only app in this repository that requires elevated (administrator) privileges to install.

## Usage

[Scoop](http://scoop.sh/) is apt-get (or homebrew) for Windows.

To add this bucket to scoop, type:

```sh
scoop bucket add rasa https://github.com/rasa/scoops.git
```

You can also install apps without adding the bucket. For example:

```sh
scoop install https://raw.githubusercontent.com/rasa/scoops/master/bucket/android-messages.json
```
