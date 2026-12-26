---
repo: "soobhanu55/JobPulse"
name: "JobPulse"
description: "This week's student jobs in Germany, matched to your CV in your own browser. Shows what fits, what is missing and what to learn next."
readmeQualityOk: true
url: "https://github.com/soobhanu55/JobPulse"
homepage: "https://jobpulse-students.vercel.app"
language: "JavaScript"
languages: ["JavaScript", "Python"]
languagePcts: [58, 27]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-09-26T14:35:57Z"
lastCommitAt: "2026-12-26T23:42:13Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 75
undervaluedScore: 33
maintainers: ["soobhanu55", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/64075ece237f505d4e7135d998417daa55f052fc6776b56da1cf98b6794f9a3a/soobhanu55/JobPulse"
---

# JobPulse

**New student jobs in Germany, matched to your CV.** Upload a CV and see which jobs suit you, what is missing and what to learn next. Free, no account, and the CV never leaves your device.

**[Open JobPulse](https://jobpulse-students.vercel.app)**

I built this after applying to hundreds of student jobs myself. Most of the time went into finding out, ad by ad, whether I could apply at all.

## What it does

- Shows working student jobs, internships, theses, side jobs and first jobs in Germany **from the last 30 days**, in 18 career areas from law to logistics
- Scores each job from 0 to 100 and says why: skills you have, skills you miss, German level
- Counts which missing skill would open the most jobs, and links to a page to start learning it
- Compares an updated CV with the one before: "Good fits went from 3 to 9"
- Sorts jobs into "good fits", "learn a little first" and "with more German", and names the missing skills
- Suggests search words for other job portals, and checks any job ad you paste

## How it works

```
Arbeitnow + company sites -> collect.js (once a day) -> site/jobs.json -> your browser <- your CV
```
