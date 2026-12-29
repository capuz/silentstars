---
repo: "dhondta/bots-scheduler"
name: "bots-scheduler"
description: "Cron-like system based on Nextdoor Scheduler, PyBots and Tinyscript"
readmeQualityOk: true
url: "https://github.com/dhondta/bots-scheduler"
language: "Python"
languages: ["Python"]
languagePcts: [71]
topics: ["cron", "ndscheduler", "pybots", "have-i-been-pwned", "have-i-been-sold", "shodan", "censys", "ghostproject", "nuclear-leaks", "osint"]
stars: 15
forks: 4
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2019-11-03T21:33:51Z"
lastCommitAt: "2026-12-29T13:42:07Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 100
undervaluedScore: 61
maintainers: ["dhondta"]
openGraphImageUrl: "https://opengraph.githubassets.com/bc43a217c470999dc62fb036787cd7a6e1ad751ae50a8a4606dcacd26b24d9fb/dhondta/bots-scheduler"
---

Bots Scheduler runs security checks at regular times, like Cron, and is managed from a Web interface. Its jobs rely on [PyBots](https://github.com/dhondta/python-pybots) for querying Web services such as Shodan or Have I Been Pwned.

- **Schedule** jobs with the syntax of Cron, pause them or run them at once.
- **Read the reports** in the browser, or get them by email.
- **Follow the risk**: each finding has a criticity, from which a score is computed. Get the overall score and all the findings by email every day, week or month.
- **[Describe your organization](https://bots-scheduler.readthedocs.io/en/latest/organization.html)** (sectors of activity, countries, domains, ...) for highlighting what concerns it.
- **Manage the data files** (IP addresses, domains, emails, ...) used by the jobs.
- **Protect** the interface with an authentication proxy over HTTPS, and keep audit logs with the username.
- **Extend** it with your own jobs, written as small Python classes.
- **Automate** it with the REST API.
