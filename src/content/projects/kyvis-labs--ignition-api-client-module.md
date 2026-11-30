---
repo: "Kyvis-Labs/ignition-api-client-module"
name: "ignition-api-client-module"
description: "An Ignition module that provides an easy way to interface with REST APIs without having to write scripts in Ignition."
readmeQualityOk: true
url: "https://github.com/Kyvis-Labs/ignition-api-client-module"
language: "Java"
languages: ["Java"]
languagePcts: [90]
stars: 24
forks: 0
openIssues: 5
closedIssues: 0
watchers: 4
contributors: 4
recentReleases: 0
createdAt: "2022-12-10T00:06:55Z"
lastCommitAt: "2026-11-30T19:34:32Z"
lastReleaseAt: "2026-08-07T20:19:29Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 57
undervaluedScore: 24
maintainers: ["iatraviscox", "traviscox"]
openGraphImageUrl: "https://opengraph.githubassets.com/d81a388acae6e81813e781e09b9192caa05e8919f788d97080bee5b2f8817a3c/Kyvis-Labs/ignition-api-client-module"
---

# API Client Module 

An Ignition module that provides an easy way to interface with REST APIs without having to write scripts in Ignition. The module allows you to specify the interaction with an API through a configuration YAML. The YAML configuration is designed to be portable for easy sharing. All sensitive information related to the API is stored and protected in Ignition's internal database as encrypted variables. The module will perform the REST calls, parse the response, and execute actions to store data to Ignition tags, invoke other APIs, or handle the response with a Python script. 

The API Client Module provides support for:

1. All HTTP methods (GET, POST, PUT, DELETE, HEAD, PATCH)
2. HTTPS with the ability to disable certificate verification (if needed)
3. Execute manually, on a timer, through a cron schedule, or triggered from an Ignition tag
4. Multiple authentication types (Bearer, Basic Auth, Session Auth, OAuth2)
5. JSON and JSON path support
6. Write results to tags provided by the module in a realtime tag provider called `API`
7. Webhooks or callbacks to push data to Ignition without having to poll for data. Requires Ignition to be exposed to the internet.
