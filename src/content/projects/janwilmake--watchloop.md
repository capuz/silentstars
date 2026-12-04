---
repo: "janwilmake/watchloop"
name: "watchloop"
description: "🎼 Claude Code skill: an unattended nightly loop that turns Linear tickets into reviewed PRs"
readmeQualityOk: true
url: "https://github.com/janwilmake/watchloop"
language: "Shell"
languages: ["Shell"]
languagePcts: [90]
topics: ["ai-agents", "claude-code", "github", "linear"]
stars: 14
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 1
createdAt: "2026-08-13T16:42:31Z"
lastCommitAt: "2026-12-04T20:30:10Z"
lastReleaseAt: "2026-10-20T08:49:01Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 89
undervaluedScore: 44
maintainers: ["janwilmake", "cody-hyre"]
openGraphImageUrl: "https://opengraph.githubassets.com/547f728ef4d8a10efaa9b7bf0d3bd3f54a9d1e0d74efae19a9b1a2f13145466c/janwilmake/watchloop"
---

# 🎼 watchloop

**Tickets in. Reviewed pull requests out. Nobody watching.**

A [Claude Code](https://claude.com/claude-code) skill that runs your Linear board
overnight and hands you a morning of pull requests to read.

## What makes it different

**The whole interface is two surfaces.** A ticket in Linear, and a comment on a
pull request. There is no chat window to steer, no label to remember, no plan to
approve inside the tracker. To change the direction of the work you comment on the
PR, and the loop reads it, answers it by name, and acts on it. That works on a
**merged** PR too, which is where it earns its keep: merge, note the follow-up work
the PR spotted but left out of scope, and the loop turns your note into the next
ticket by itself. Teammates can steer it the same way, on purpose.

**Draft means something.** A PR leaves draft only on evidence — a review, a fix
pass over that review, a screenshot when a user can see the change, no merge
conflict, and CI green on the head commit. It never leaves draft on an agent's
say-so. So what is not a draft in the morning is what is actually ready, and the
drafts are the pile you can ignore until you have time.
