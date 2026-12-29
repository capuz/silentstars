---
repo: "DavidKrGH/Dockkeep"
name: "Dockkeep"
description: "Scheduled Restic backups and Rclone syncs for your home server — one container, web UI, plain TOML config."
readmeQualityOk: true
url: "https://github.com/DavidKrGH/Dockkeep"
language: "Python"
languages: ["Python"]
languagePcts: [87]
stars: 6
forks: 0
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-08-04T21:06:56Z"
lastCommitAt: "2026-12-29T22:51:14Z"
lastReleaseAt: "2026-08-09T12:26:14Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 40
undervaluedScore: 1
maintainers: ["DavidKrGH", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/4e77389e9f94401bfdd6c3d890754c30c38b1833c03378915260046c3fc77579/DavidKrGH/Dockkeep"
---

---

Dockkeep runs the backups you would otherwise write cron jobs and shell scripts
for. You describe *what* to back up, *where to*, and *when* in the web UI; under
the hood Dockkeep stores that as one plain TOML file you can still read, review,
and edit. It then takes care of running the jobs, keeping snapshots pruned,
uploading copies off-site, logging everything, telling you when something
breaks, and getting your files back when you need them.

Underneath it is plain [Restic](https://restic.net/) and
[Rclone](https://rclone.org/). Dockkeep does not invent a backup format and does
not hide the tools: your repositories stay ordinary Restic repositories that any
`restic` binary can read, with or without Dockkeep. That is deliberate — the day
you need your data back is the worst possible day to depend on a tool that is
also broken.

It is built for local, trusted environments: self-hosted home servers, homelabs,
NAS and Unraid boxes, small internal machines.
