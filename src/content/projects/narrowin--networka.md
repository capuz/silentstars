---
repo: "narrowin/networka"
name: "networka"
description: "Network automation CLI: run commands, check intent, test changes in a lab and upgrade with checks. Python, multi-vendor, with saved evidence."
readmeQualityOk: true
url: "https://github.com/narrowin/networka"
homepage: "https://narrowin.github.io/networka/"
language: "Python"
languages: ["Python"]
languagePcts: [98]
topics: ["hacktoberfest", "cisco", "cli", "containerlab", "mikrotik", "network-automation", "network-engineering", "networking", "python", "routeros"]
stars: 11
forks: 1
openIssues: 6
closedIssues: 18
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2025-08-12T14:25:40Z"
lastCommitAt: "2026-12-24T12:32:26Z"
lastReleaseAt: "2025-09-01T08:14:45Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 95
undervaluedScore: 73
maintainers: ["mischadiehm", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/83e71da19176c40ff63977ab8e0e4bdee53f6ddddfed7102e5994361be2d127e/narrowin/networka"
---

The <code>Eierlegende Wollmilchsau</code> of network operations — optimized
    for your daily workflows.
    Run commands on every device, check the state you intended, test a change
    in a lab, and upgrade a whole group with checks before and after the
    reboot. One CLI, over SSH.

Did every port come back after the reboot? In a separate RouterOS lab run,
Networka reported FAIL on `switch2` and named `ether3`. Its status had changed
from `link-ok` to `no-link`.

Networka at work on a MikroTik MLAG pair in a containerlab lab: one command
on both switches, eight intent items, and the same verdict again from the saved
evidence, without the switches.

## _The Networka Monologue_

_“People ask the question…_ <br>
**what’s a Networka?** <br>

And I tell 'em — <br>
it's **not** about cables, configs, and pings. <br>
_Oh no._ <br>
There’s more to it than that, my friend. <br>

We all like a bit of the good life — <br>
some the uptime, some the security, <br>
others the automation, the visibility, or the compliance. <br>
