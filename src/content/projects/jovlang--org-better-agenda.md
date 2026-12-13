---
repo: "Jovlang/org-better-agenda"
name: "org-better-agenda"
description: "Multilingual Org-Agenda view with GTD-inspired categories"
readmeQualityOk: true
url: "https://github.com/Jovlang/org-better-agenda"
language: "Emacs Lisp"
languages: ["Emacs Lisp"]
languagePcts: [100]
stars: 15
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-04-06T14:12:50Z"
lastCommitAt: "2026-12-13T18:19:46Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 59
undervaluedScore: 40
maintainers: ["Jovlang"]
openGraphImageUrl: "https://opengraph.githubassets.com/ad8505349f72ac46cbb50dfcce6ee8d51e38cd6dd58717cfd759e85439f8c314/Jovlang/org-better-agenda"
---

# Org-Better-Agenda

Emacs package providing a custom `org-agenda` view with opinionated sorting and highlighting.

## Features

- **30-day agenda** starting today, with all-day events sorted before timed entries; the recommended config binds `V` to cycle through 7, 14, and 30 days
- **"Must do" section** — unfinished entries with deadlines, including headings without a TODO keyword; excludes `WAITING`. Shows overdue deadlines and deadlines within the next 365 days, sorted by the earlier of their scheduled date and deadline
- **"When I have time" section** — tasks without deadlines, scheduled dates, or active timestamps, excluding `WAITING` and `SOMEDAY`; `NEXT` tasks sort first
- **"When the universe has time" section** — all `WAITING` tasks, including dated ones
- **"When I feel like it" section** — all `SOMEDAY` tasks, in the final section
- Deadline countdowns such as `7d` or `-2d`, colored by urgency: up to 7 days (including overdue), 8–14 days, 15–90 days, and more than 90 days
- Custom faces for timed entries, all-day events, deadline dates, and scheduled dates
- Hides empty calendar dates and omits any agenda section with no entries
- Integrates with `org-modern` for…
