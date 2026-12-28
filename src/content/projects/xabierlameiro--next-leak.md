---
repo: "xabierlameiro/next-leak"
name: "next-leak"
description: "Find out whether your Next.js app actually leaks memory - how much, on which route, and whose fault it is."
readmeQualityOk: true
url: "https://github.com/xabierlameiro/next-leak"
homepage: "https://xabierlameiro.com/next-leak"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
topics: ["devtools", "heap-snapshot", "memory-leak", "nextjs", "nodejs", "performance"]
stars: 17
forks: 0
openIssues: 0
closedIssues: 8
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-07-21T12:35:25Z"
lastCommitAt: "2026-12-28T14:29:03Z"
lastReleaseAt: "2026-07-26T03:36:45Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 99
undervaluedScore: 49
maintainers: ["xabierlameiro", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1307683908/120bb66f-f819-43ca-86f6-d687a99c9e97"
discussionCount: 1
---

# <img src="https://raw.githubusercontent.com/xabierlameiro/next-leak/main/docs/logo.svg" width="36" height="36" align="top" alt=""> next-leak

> Find out whether your self-hosted Next.js app leaks memory — on which route, how fast, and whose fault it is.

Your server's memory climbs until the pod is `OOMKilled` (exit 137) or Node dies
with `JavaScript heap out of memory`, and the restart wipes the evidence. Every
report of this ends with *"please send heap snapshots taken after a forced GC"*.
next-leak runs that measurement for you, route by route, and answers with
evidence a maintainer would accept.

One of four answers:

1. **No leak.** The spike drains when traffic stops. This is the most common case.
2. **Filling up, not leaking.** A bounded cache growing towards its ceiling.
3. **A leak in your code or a dependency**, named down to the source file when the build has source maps.
4. **A leak in Next.js itself**, matched against known issues and the release that fixed them, with an issue draft.
