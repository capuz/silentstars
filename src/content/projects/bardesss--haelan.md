---
repo: "bardesss/haelan"
name: "haelan"
description: "Self-hosted dashboard and local mirror for your household's Google Health data. One SQLite file, one container, no telemetry."
readmeQualityOk: true
url: "https://github.com/bardesss/haelan"
homepage: "https://bardesss.github.io/haelan/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [87]
topics: ["dashboard", "docker", "google-health", "health", "health-data", "personal-analytics", "quantified-self", "self-hosted", "sqlite", "typescript"]
stars: 43
forks: 10
openIssues: 7
closedIssues: 104
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-08-19T13:28:50Z"
lastCommitAt: "2026-12-26T10:30:38Z"
lastReleaseAt: "2026-09-12T06:35:25Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 99
undervaluedScore: 43
maintainers: ["bardesss"]
openGraphImageUrl: "https://opengraph.githubassets.com/85df0bf6aa2b2f60cfcc0df20b8998bcdbaeab8c08d1cba85f83f522e468e264/bardesss/haelan"
---

# Hælan

*Hælan* is Old English for "to heal, to make whole" — the root of both *heal* and *health*. The
package, the image and the command are all `haelan`.

**A self-hosted dashboard and local mirror for your own health data, read from Google's Health API
or, for an all-Android household, from a companion app that needs no Google Cloud project at
all.** One household, one instance, no telemetry, no hosted offering.

The reason it is self-hosted is structural rather than ideological. Google caps an unverified
OAuth client at 100 users, and clearing verification for health scopes needs a paid third-party
security assessment. A hosted dashboard therefore stalls at a hundred signups no matter how good
it is. An instance whose only users are the people who own its OAuth client never meets that cap.
The direct cost is that every household brings its own Google Cloud project; the direct benefit is
that no ceiling exists.
