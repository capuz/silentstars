---
repo: "hackutd/harp"
name: "harp"
description: "Hackathon Administration & Resources Platform"
readmeQualityOk: true
url: "https://github.com/hackutd/harp"
homepage: "https://harp.hackutd.co"
language: "TypeScript"
languages: ["TypeScript", "Go"]
languagePcts: [53, 45]
stars: 5
forks: 0
openIssues: 8
closedIssues: 62
watchers: 0
contributors: 14
recentReleases: 5
createdAt: "2026-01-22T22:34:23Z"
lastCommitAt: "2026-12-17T22:30:48Z"
lastReleaseAt: "2026-10-12T01:51:33Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 94
undervaluedScore: 84
maintainers: ["balebbae", "devin-ai-integration[bot]", "anishalle"]
openGraphImageUrl: "https://opengraph.githubassets.com/2333b08496ec22be298091a7c61bb58dbf586b8c9e15a0ddee9bc0bc2651e5bf/hackutd/harp"
---

API docs: <a href="https://harp-demo.hackutd.co/v1/swagger/index.html#/">harp-demo.hackutd.co/v1/swagger</a>
    (username <code>admin</code>, password <code>password</code>)

| Service | Cost |
| --- | --- |
| Neon (Postgres) | $13.05 (Oct) + $23.72 (Nov) = $36.77 |
| GCP | $13.79 |
| Total | ~$50.56 |

Email goes through SendGrid, which HackUTD already pays for, so it isn't counted above.

**Running a hackathon at your school?** [ADOPTING.md](https://github.com/hackutd/harp/blob/HEAD/ADOPTING.md) is the whole
setup path — fork, deploy, configure, and redesign it as your own. Harp is a
starting point, not an upstream you have to track.

## What is Harp?

Running a hackathon often means piecing together forms, spreadsheets, email tools, schedules, and check-in systems. Harp brings that work into one place. It helps organizers manage the event from the moment applications open through the final day of the hackathon.

The Go backend sits at the center of Harp. It handles the work behind applications, reviews, acceptances and rejections, schedules, walk-in queues, user access, event settings, and live event data. Two web experiences connect to it:
