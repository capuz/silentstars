---
repo: "tomgrin10/paseo-follow-up"
name: "paseo-follow-up"
description: "Follows every workspace your coding agents work in until it's done: one list of what needs you."
readmeQualityOk: true
url: "https://github.com/tomgrin10/paseo-follow-up"
homepage: "https://paseo.sh/plugins/tomgrin10/follow-up"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [81]
topics: ["ai-agents", "claude-code", "codex", "developer-tools", "github", "graphite", "paseo", "paseo-plugin", "pull-requests"]
stars: 12
forks: 7
openIssues: 4
closedIssues: 10
watchers: 0
contributors: 6
recentReleases: 10
createdAt: "2026-10-23T12:44:38Z"
lastCommitAt: "2026-12-09T17:12:29Z"
lastReleaseAt: "2026-11-05T11:57:15Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 94
undervaluedScore: 64
maintainers: ["tomgrin10"]
openGraphImageUrl: "https://opengraph.githubassets.com/3b9ac23f956ce8dca0488a032b412704a788efe6567f04ab317366eb4273badd/tomgrin10/paseo-follow-up"
---

# Follow-up

**Every agent, one inbox.**

Your agents work in parallel. Your attention span doesn't. Agent tools, Paseo included, are organised around chats:
you visit each one to find out whether it needs you. Follow-up is a [Paseo](https://paseo.sh) plugin organised around
your attention instead. The work comes to you, in one place, ranked.

36 seconds: Home, Catch up, automatic follow-ups, the Assistant.

## Install

```sh
paseo plugin install npm:paseo-follow-up
```

You need Paseo 0.15 or later and Node 22+ on the machine Paseo runs on; a signed-in GitHub CLI (`gh`) there is optional and turns on PR tracking, and a signed-in GitLab CLI (`glab`) does the same for [GitLab merge requests](#gitlab-merge-requests). It works with any agent Paseo runs. Then open
Follow-up in Paseo's sidebar. A one-page setup checks GitHub and your agents and asks what Follow-up may do on its own
and in your chats, saying what each choice costs.
