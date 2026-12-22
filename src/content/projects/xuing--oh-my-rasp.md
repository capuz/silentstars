---
repo: "xuing/oh-my-rasp"
name: "oh-my-rasp"
description: "Aiming to be the best-in-class Runtime Application Self-Protection (RASP) tool.  （🚀 Under development.）"
readmeQualityOk: true
url: "https://github.com/xuing/oh-my-rasp"
language: "Java"
languages: ["Java", "Go"]
languagePcts: [40, 20]
topics: ["devsecops", "java", "rasp", "security"]
stars: 10
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 4
createdAt: "2026-05-31T23:25:42Z"
lastCommitAt: "2026-12-22T12:49:43Z"
lastReleaseAt: "2026-12-02T18:10:46Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 57
maintainers: ["xuing", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/8dbbda9b24ed81b1a489ba49f8dc50cfa83ae591eee2053a50194896be2185b2/xuing/oh-my-rasp"
---

# OhMyRASP

OhMyRASP is security software that runs inside a Java application. You add one JAR file to the command that starts the JVM, and you change no application code. In `block` mode, OhMyRASP stops an OS command, a gadget deserialization, or an altered SQL query before it runs. You can first start in `monitor` mode, which records attacks and lets every call proceed.

A firewall in front of an application sees only raw request bytes and has to guess what the application will do with them. OhMyRASP runs inside the JVM and inspects the actual arguments and call stack at execution time, so it stops attacks that bypass perimeter filters. Software of this kind is called RASP, short for runtime application self-protection. That protection matters more now. AI tools write application code faster than teams can review it, and [AI agents can turn public vulnerability notices into working exploits](https://arxiv.org/abs/2404.08144). When a source fix takes days or weeks to ship, OhMyRASP can block the exploit inside the running JVM.
