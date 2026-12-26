---
repo: "tegonal/gt"
name: "gt"
description: "Utility to retrieve files from a git repository"
readmeQualityOk: true
url: "https://github.com/tegonal/gt"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
topics: ["hacktoberfest", "utility"]
stars: 13
forks: 1
openIssues: 1
closedIssues: 3
watchers: 3
contributors: 6
recentReleases: 0
createdAt: "2022-06-15T08:44:33Z"
lastCommitAt: "2026-12-26T20:45:21Z"
lastReleaseAt: "2022-09-15T13:36:54Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 93
undervaluedScore: 65
maintainers: ["robstoll", "tegonal-bot", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/4fd7d0d95505ac7d254336f1ac46ef78e17ab8b09e7648b67cafe0357f360862/tegonal/gt"
discussionCount: 0
---

# gt

g(it)t(ools) is a bash based script which pulls a file or a directory stored in a git repository.
It includes automatic verification via GPG.  
It enables that files (e.g. scripts, config files etc.) can be maintained at a single place and pulled into multiple
projects (at different places per file if desired).
In this sense, gt is a bit like a package manager which is based on git repositories but without dependency resolution
and such.

You have scripts you use in multiple projects and would like to have a single place where you maintain them.
Maybe you even made them public so that others can use them as well
(as we have done with [Tegonal scripts](https://github.com/tegonal/scripts)).
This tool provides an easy way to pull them into your project.

Likewise, you can use gt to pull other kind of scripts (not only bash scripts, e.g. gradle scripts), config files,
templates etc. which you use in multiple projects but want to maintain at a single place.
