---
repo: "vtmocanu/uzi"
name: "uzi"
description: "Uzinele Întunecate (uzi): an AI software factory"
readmeQualityOk: true
url: "https://github.com/vtmocanu/uzi"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [48, 45]
stars: 252
forks: 31
openIssues: 341
closedIssues: 2031
watchers: 1
contributors: 12
recentReleases: 0
createdAt: "2026-08-27T14:04:34Z"
lastCommitAt: "2026-12-21T14:29:22Z"
lastReleaseAt: "2026-08-30T17:59:57Z"
status: "thriving"
tags: []
healthScore: 97
undervaluedScore: 27
maintainers: ["vtmocanu-uzi", "vtmocanu", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/406a8b7b5dab6d1a90182bc135fddcd1dc92c47180ec44041a7e96603e0d638a/vtmocanu/uzi"
---

alt="A dark factory corridor: a white-backlit uzi sign reading 'Specs in. Pull requests out.', a white humanoid robot labelled 'Lead' overseeing the floor with a tablet, and a conveyor of robotic arms assembling glowing amber code crates past a night skyline">

A **dark factory** runs with the lights off: no human on the floor. Machines take the raw input, do the work, and hand back a finished part. I built one for software. It is called **uzi** (Uzinele Întunecate, "dark factories"), and it is open source.

You point it at a forge (GitLab, GitHub, or Forgejo), label an issue `uzi`, and it plans the work, waits for your approval, writes the code under an implement-and-review loop, opens a pull request from a fresh branch, and moves the issue to human review. When a CI pipeline goes red, it diagnoses the failure and opens a fix. The lights are off the whole time. You show up for two decisions: **approve the plan**, and **merge the PR**.

Not a *fully* dark factory, and on purpose: those two decisions stay human, and (unless you opt into autopilot) nothing is written until you sign off on the plan. The lights are off for the work, not for the call to ship.
