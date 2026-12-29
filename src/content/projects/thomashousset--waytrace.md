---
repo: "thomashousset/WayTrace"
name: "WayTrace"
description: "OSINT recon through the Wayback Machine: rebuilds a domain's history and extracts 70+ categories of findings."
readmeQualityOk: true
url: "https://github.com/thomashousset/WayTrace"
homepage: "https://waytrace.org"
language: "Python"
languages: ["Python"]
languagePcts: [79]
topics: ["fastapi", "information-gathering", "osint", "reconnaissance", "security-tools", "threat-intelligence", "wayback-machine", "web-archive"]
stars: 60
forks: 5
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 6
createdAt: "2026-06-27T13:42:31Z"
lastCommitAt: "2026-12-29T17:48:16Z"
lastReleaseAt: "2026-12-29T17:48:30Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 39
maintainers: ["thomashousset"]
openGraphImageUrl: "https://opengraph.githubassets.com/ec7265c7ef430742a5efa2761b10f3f140a9ce38df6b849b49bd055963873ec8/thomashousset/WayTrace"
---

# <img src="https://raw.githubusercontent.com/thomashousset/WayTrace/HEAD/frontend/icons/icon.svg" width="32" height="32" alt=""> WayTrace

**English** · [Français](https://github.com/thomashousset/WayTrace/blob/HEAD/README.fr.md)

WayTrace reads the pages the Wayback Machine kept of a domain and lists what
they exposed: emails, accounts, subdomains, keys, internal addresses, files,
73 categories in all. Each value comes with the first and the last time it was
seen, the captures that show it, and what became of it.

It needs no API key, and it sends nothing to the domain you look at. The pages
come from archive.org, and from Common Crawl if you turn it on.

from a simulated archive: every value in it is made up. The pictures of this
page are taken offline by [`tools/capture`](https://github.com/thomashousset/WayTrace/blob/HEAD/tools/capture).</sub>

To see a report before scanning anything, open the sample one from the home
page: a fictitious site, invented data, every view, and every export but the
`.waytrace` archive.

## What a finding looks like

One line of the JSON Lines export of that report, spread out and shortened:
