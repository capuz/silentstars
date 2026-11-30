---
repo: "ioBroker/ioBroker.web"
name: "ioBroker.web"
description: "Simple WWW web server on express for ioBroker"
readmeQualityOk: true
url: "https://github.com/ioBroker/ioBroker.web"
language: "HTML"
languages: ["HTML", "JavaScript"]
languagePcts: [49, 20]
topics: ["iobroker", "visualization", "scada", "smarthome", "homeautomation"]
stars: 49
forks: 31
openIssues: 6
closedIssues: 207
watchers: 5
contributors: 37
recentReleases: 0
createdAt: "2014-08-29T19:49:21Z"
lastCommitAt: "2026-11-30T14:16:41Z"
lastReleaseAt: "2020-07-27T22:06:40Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 94
undervaluedScore: 59
maintainers: ["GermanBluefox", "dependabot[bot]", "hdering"]
openGraphImageUrl: "https://opengraph.githubassets.com/1b499a713d6819574a0a405bfc23891398a8fadc60b0e6ff93bd48a39028618e/ioBroker/ioBroker.web"
---

# ioBroker.web

Web server on the base of Node.js and express to read the files from ioBroker DB.

**This adapter uses Sentry libraries to automatically report exceptions and code errors to the developers.** 
For more details and for information how to disable the error reporting see [Sentry-Plugin Documentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry)! Sentry reporting is used starting with js-controller 3.0.

## Tuning Web-Sockets
On some web-sockets clients, there is a performance problem with communication. 
Sometimes this issue is due to the fallback of socket.io communication on a long polling mechanism.
You can set the option *Force Web-Sockets* to force using only web-sockets transport.

## Let's Encrypt Certificates
Read [here](https://github.com/ioBroker/ioBroker.admin#lets-encrypt-certificates)
